// Journey planner for the Delhi NCR metro network.
// Graph state = (station, service). Riding moves along a service; changing service costs a walk plus a wait.
import { LINES, SERVICES, STATIONS, WALKWAY_INDEX, getStation, serviceTerminal } from './network.js';
import data from './data.js';
import { journeyFare } from './fare.js';
import { activeNotices, headway, isOffPeakDiscount, isRunning, isSundayFareDay, istParts, formatClock } from './time.js';

const DEFAULT_TRANSFER_MIN = 4;
const RIDE_SPEED_KMH = { airport: 75, rapid: 35, default: 42 };
const DWELL_MIN = { airport: 1, default: 0.4 };
// Average station spacing (km) per line, used only when coordinates are missing.
const AVG_SPACING_KM = { red: 1.23, yellow: 1.36, blue: 1.17, green: 1.3, violet: 1.41, pink: 1.7, magenta: 1.53, grey: 1.73, airport: 4.1, aqua: 1.48, rapid: 1.1 };
const TYPICAL_WAIT = { airport: 5, aqua: 4, grey: 4, default: 2 };

function haversineKm(a, b) {
  const R = 6371, toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat), dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Official route length per line (km), used to scale coordinate distances so that totals match.
const LINE_LENGTH_KM = { red: 34.55, yellow: 49.02, blue: 64.62, green: 28.79, violet: 46.34, pink: 73.49, magenta: 50.18, grey: 5.19, airport: 24.8, aqua: 29.7, rapid: 12.85 };

function rawSegmentKm(lineKey, aId, bId) {
  const a = STATIONS[aId], b = STATIONS[bId];
  if (a.lat != null && b.lat != null) {
    const d = haversineKm(a, b);
    if (d > 0.2 && d < 12) return d;
  }
  return null;
}

// Per-line scale: official length / sum of straight-line distances over the line's unique track segments.
const LINE_SCALE = {};
{
  const seen = {};
  for (const svc of SERVICES) {
    const n = svc.stations.length;
    for (let i = 0; i < n - (svc.circular ? 0 : 1); i++) {
      const a = svc.stations[i], b = svc.stations[(i + 1) % n];
      const key = [a, b].sort().join('|');
      const bucket = (seen[svc.line] ||= { keys: new Set(), known: 0, knownCount: 0, unknownCount: 0 });
      if (bucket.keys.has(key)) continue;
      bucket.keys.add(key);
      const d = rawSegmentKm(svc.line, a, b);
      if (d == null) bucket.unknownCount++; else { bucket.known += d; bucket.knownCount++; }
    }
  }
  for (const [line, b] of Object.entries(seen)) {
    const official = LINE_LENGTH_KM[line];
    const total = b.knownCount + b.unknownCount;
    // only trust coordinates when nearly all segments have them
    if (official && b.knownCount >= total * 0.9) {
      const estUnknown = b.unknownCount * (b.known / Math.max(1, b.knownCount));
      LINE_SCALE[line] = official / (b.known + estUnknown);
    }
  }
}

export function segmentKm(lineKey, aId, bId) {
  const d = rawSegmentKm(lineKey, aId, bId);
  if (d != null && LINE_SCALE[lineKey]) return d * LINE_SCALE[lineKey];
  if (d != null) return d * 1.1; // tracks are not straight lines
  return AVG_SPACING_KM[lineKey] ?? 1.3;
}

// Airport Express needs its own (pricier) ticket, so only use it when it clearly helps:
// boarding it costs extra unless the journey starts or ends on a station served only by it.
const AIRPORT_ONLY = new Set(Object.values(STATIONS).filter(s => s.lines.length === 1 && s.lines[0] === 'airport').map(s => s.id));
const AIRPORT_BOARD_PENALTY = 25;

function segmentMinutes(lineKey, km) {
  const speed = RIDE_SPEED_KMH[lineKey] ?? RIDE_SPEED_KMH.default;
  const dwell = DWELL_MIN[lineKey] ?? DWELL_MIN.default;
  return (km / speed) * 60 + dwell;
}

// ---------- graph ----------
// node key: `${stationId}@${serviceId}` for riding, `${stationId}` for standing on the concourse.
const adjacency = new Map();
function addEdge(from, to, cost, meta) {
  if (!adjacency.has(from)) adjacency.set(from, []);
  adjacency.get(from).push({ to, cost, ...meta });
}

const SEG = new Map(); // `${svc}|${a}|${b}` -> {km, min}
for (const svc of SERVICES) {
  const n = svc.stations.length;
  const pairs = [];
  for (let i = 0; i < n - 1; i++) pairs.push([i, i + 1]);
  if (svc.circular) pairs.push([n - 1, 0]);
  for (const [i, j] of pairs) {
    const a = svc.stations[i], b = svc.stations[j];
    const km = segmentKm(svc.line, a, b);
    const min = segmentMinutes(svc.line, km);
    SEG.set(`${svc.id}|${a}|${b}`, { km, min });
    addEdge(`${a}@${svc.id}`, `${b}@${svc.id}`, min, { kind: 'ride', svc: svc.id, dir: '+' });
    if (!svc.oneWay) {
      SEG.set(`${svc.id}|${b}|${a}`, { km, min });
      addEdge(`${b}@${svc.id}`, `${a}@${svc.id}`, min, { kind: 'ride', svc: svc.id, dir: '-' });
    }
  }
  for (const st of svc.stations) {
    const wait = TYPICAL_WAIT[svc.line] ?? TYPICAL_WAIT.default;
    addEdge(st, `${st}@${svc.id}`, wait, { kind: 'board', svc: svc.id });
    addEdge(`${st}@${svc.id}`, st, data.transferMinutes[st] ?? DEFAULT_TRANSFER_MIN, { kind: 'alight', svc: svc.id });
  }
}
for (const [a, links] of Object.entries(WALKWAY_INDEX)) {
  for (const l of links) addEdge(a, l.to, l.minutes, { kind: 'walk', note: l.note });
}

// ---------- shortest path ----------
class Heap {
  constructor() { this.a = []; }
  push(x) { const a = this.a; a.push(x); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop() { const a = this.a; const top = a[0]; const last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return top; }
  get size() { return this.a.length; }
}

function dijkstra(fromId, toId, { boardPenalty = 0, avoid = new Set() } = {}) {
  const dist = new Map([[fromId, 0]]);
  const prev = new Map();
  const heap = new Heap();
  heap.push([0, fromId]);
  while (heap.size) {
    const [d, u] = heap.pop();
    if (d > (dist.get(u) ?? Infinity)) continue;
    if (u === toId) break;
    for (const e of adjacency.get(u) || []) {
      if (e.kind === 'board' && avoid.has(e.svc)) continue;
      // the first boarding is not an interchange; later boardings get the penalty
      let c = e.cost;
      if (e.kind === 'board' && u !== fromId) c += boardPenalty;
      if (e.kind === 'board' && e.svc === 'airport' && !AIRPORT_ONLY.has(fromId) && !AIRPORT_ONLY.has(toId)) c += AIRPORT_BOARD_PENALTY;
      if (e.kind === 'walk' && u !== fromId) c += boardPenalty / 2;
      const nd = d + c;
      if (nd < (dist.get(e.to) ?? Infinity)) {
        dist.set(e.to, nd);
        prev.set(e.to, { from: u, edge: e });
        heap.push([nd, e.to]);
      }
    }
  }
  if (!dist.has(toId)) return null;
  const steps = [];
  let cur = toId;
  while (cur !== fromId) {
    const p = prev.get(cur);
    steps.push({ from: p.from, to: cur, edge: p.edge });
    cur = p.from;
  }
  return steps.reverse();
}

// ---------- itinerary ----------
const stationOf = key => key.split('@')[0];

function platformFor(stationId, svc, dir) {
  const st = STATIONS[stationId];
  const p = st.platforms && st.platforms[svc.group];
  return (p && p[dir]) || null;
}

/** Terminal names served in this direction between two stations, across services of the same line. */
function towardsLabel(svc, dir, fromId, toId) {
  if (svc.circular) return null;
  const names = [];
  for (const s of SERVICES) {
    if (s.line !== svc.line || s.circular) continue;
    const i = s.stations.indexOf(fromId), j = s.stations.indexOf(toId);
    if (i < 0 || j < 0) continue;
    if ((j > i ? '+' : '-') !== dir) continue;
    const t = serviceTerminal(s, dir);
    if (t && !names.includes(t.name)) names.push(t.name);
  }
  if (!names.length) names.push(serviceTerminal(svc, dir).name);
  return names;
}

function buildLegs(steps) {
  const legs = [];
  let ride = null;
  const flushRide = () => { if (ride) { legs.push(ride); ride = null; } };
  for (const s of steps) {
    const e = s.edge;
    if (e.kind === 'ride') {
      const svc = SERVICES.find(x => x.id === e.svc);
      const a = stationOf(s.from), b = stationOf(s.to);
      const seg = SEG.get(`${svc.id}|${a}|${b}`);
      if (!ride || ride.serviceId !== svc.id) {
        flushRide();
        ride = { type: 'ride', serviceId: svc.id, service: svc, line: svc.line, dir: e.dir, from: a, to: b, stations: [a, b], km: seg.km, minutes: seg.min };
      } else {
        ride.to = b; ride.stations.push(b); ride.km += seg.km; ride.minutes += seg.min;
      }
    } else if (e.kind === 'alight') {
      flushRide();
    } else if (e.kind === 'walk') {
      flushRide();
      legs.push({ type: 'walk', from: stationOf(s.from), to: stationOf(s.to), minutes: e.cost, note: e.note });
    }
  }
  flushRide();
  return legs;
}

function signature(legs) {
  return legs.filter(l => l.type === 'ride').map(l => `${l.serviceId}:${l.from}>${l.to}`).join('|');
}

function decorate(legs, fromId, toId, startMinutes, parts) {
  const out = [];
  let t = startMinutes;
  let prevRide = null;
  for (let i = 0; i < legs.length; i++) {
    const leg = legs[i];
    if (leg.type === 'walk') {
      out.push({ type: 'walk', from: STATIONS[leg.from].name, fromId: leg.from, to: STATIONS[leg.to].name, toId: leg.to, minutes: Math.round(leg.minutes), note: leg.note, start: formatClock(t) });
      t += leg.minutes;
      prevRide = null;
      continue;
    }
    const svc = leg.service;
    const line = LINES[svc.line];
    if (prevRide) {
      const walk = data.transferMinutes[leg.from] ?? DEFAULT_TRANSFER_MIN;
      out.push({
        type: 'interchange', at: STATIONS[leg.from].name, atId: leg.from, minutes: walk,
        fromLine: LINES[prevRide.line].name, toLine: line.name, toLineKey: svc.line,
        sameLine: prevRide.line === svc.line,
      });
      t += walk;
    }
    const hw = headway(svc.line, parts);
    const wait = hw / 2;
    const depart = t + wait;
    const arrive = depart + leg.minutes;
    const towards = towardsLabel(svc, leg.dir, leg.from, leg.to);
    const nextStation = STATIONS[leg.stations[1]].name;
    out.push({
      type: 'ride',
      line: svc.line,
      lineName: line.name,
      color: line.color,
      textColor: line.text,
      system: line.system,
      serviceId: svc.id,
      circular: svc.circular,
      direction: leg.dir,
      towards,
      nextStation,
      from: STATIONS[leg.from].name,
      fromId: leg.from,
      to: STATIONS[leg.to].name,
      toId: leg.to,
      boardPlatform: platformFor(leg.from, svc, leg.dir),
      alightPlatform: platformFor(leg.to, svc, leg.dir),
      stations: leg.stations.map(id => ({ id, name: STATIONS[id].name, hindi: STATIONS[id].hindi, interchange: STATIONS[id].lines.length > 1 })),
      stops: leg.stations.length - 1,
      km: Math.round(leg.km * 10) / 10,
      minutes: Math.round(leg.minutes),
      headway: hw,
      departAt: formatClock(depart),
      arriveAt: formatClock(arrive),
      running: isRunning(svc.line, parts, svc.id),
    });
    t = arrive;
    prevRide = leg;
  }
  return { legs: out, endMinutes: t };
}

/**
 * Plan a journey.
 * @param {string} from station id, name, alias or Hindi name
 * @param {string} to
 * @param {{ date?: Date, startMinutes?: number }} opts
 * @returns {{ ok: true, from, to, routes: Route[] } | { ok: false, error: string }}
 */
export function planJourney(from, to, opts = {}) {
  const a = getStation(from), b = getStation(to);
  if (!a) return { ok: false, error: `Unknown station: ${from}` };
  if (!b) return { ok: false, error: `Unknown station: ${to}` };
  if (a.id === b.id) return { ok: false, error: 'Origin and destination are the same station.' };

  const parts = istParts(opts.date || new Date());
  if (Number.isFinite(opts.startMinutes)) parts.minutes = opts.startMinutes;
  const start = parts.minutes;

  const candidates = [
    { mode: 'fastest', steps: dijkstra(a.id, b.id, { boardPenalty: 0 }) },
    { mode: 'fewest-changes', steps: dijkstra(a.id, b.id, { boardPenalty: 30 }) },
  ];
  const seen = new Set();
  const routes = [];
  for (const c of candidates) {
    if (!c.steps) continue;
    const legs = buildLegs(c.steps);
    const sig = signature(legs);
    if (seen.has(sig)) { routes.find(r => r.signature === sig).modes.push(c.mode); continue; }
    seen.add(sig);
    const { legs: detailed, endMinutes } = decorate(legs, a.id, b.id, start, parts);
    const rides = detailed.filter(l => l.type === 'ride');
    const fare = journeyFare(rides, { sundayOrHoliday: isSundayFareDay(parts), offPeak: isOffPeakDiscount(parts) });
    const svcIds = rides.map(r => r.serviceId);
    routes.push({
      signature: sig,
      modes: [c.mode],
      legs: detailed,
      totalMinutes: Math.round(endMinutes - start),
      startAt: formatClock(start),
      arriveAt: formatClock(endMinutes),
      km: Math.round(rides.reduce((s, r) => s + r.km, 0) * 10) / 10,
      stops: rides.reduce((s, r) => s + r.stops, 0),
      stationsCount: rides.reduce((s, r) => s + r.stops, 0) + 1,
      interchanges: detailed.filter(l => l.type === 'interchange' || l.type === 'walk').length,
      fare,
      notices: activeNotices(svcIds, parts).map(n => n.note),
      allRunning: rides.every(r => r.running),
    });
  }
  if (!routes.length) return { ok: false, error: 'No route found between these stations.' };
  routes.sort((x, y) => x.totalMinutes - y.totalMinutes);
  return {
    ok: true,
    from: { id: a.id, name: a.name, hindi: a.hindi },
    to: { id: b.id, name: b.name, hindi: b.hindi },
    at: { minutes: start, clock: formatClock(start), weekday: parts.weekday },
    routes,
  };
}
