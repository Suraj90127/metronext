// Delhi NCR metro network: indices and station lookup built on top of the generated data.
import data from './data.js';

export const LINES = data.lines;
export const SERVICES = data.services;
export const STATIONS = data.stations;
export const WALKWAYS = data.walkways;
export const NETWORK_VERSION = data.version;
export const NETWORK_NOTE = data.note;

export const STATION_LIST = Object.values(STATIONS).sort((a, b) => a.name.localeCompare(b.name));

/** Normalise a station name for matching: lower case, letters and digits only. */
export function normalizeName(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\bmetro station\b|\bstation\b/g, ' ')
    .replace(/[^a-z0-9ऀ-ॿ]+/g, ' ')
    .trim();
}

export function stationSlug(station) {
  return station.id;
}

/** Ordered line keys served at a station (DMRC numbering order). */
const LINE_ORDER = Object.keys(LINES);
for (const st of Object.values(STATIONS)) {
  st.lines.sort((a, b) => LINE_ORDER.indexOf(a) - LINE_ORDER.indexOf(b));
}

/** Stations reachable by walkway from each station. */
export const WALKWAY_INDEX = {};
for (const w of WALKWAYS) {
  (WALKWAY_INDEX[w.a] ||= []).push({ to: w.b, minutes: w.minutes, note: w.note });
  (WALKWAY_INDEX[w.b] ||= []).push({ to: w.a, minutes: w.minutes, note: w.note });
}

export function isInterchange(station) {
  return station.lines.length > 1 || Boolean(WALKWAY_INDEX[station.id]);
}

export function getStation(idOrName) {
  if (!idOrName) return null;
  if (typeof idOrName === 'object') return idOrName.id ? STATIONS[idOrName.id] || null : null;
  if (STATIONS[idOrName]) return STATIONS[idOrName];
  const n = normalizeName(idOrName);
  if (!n) return null;
  // exact name, then alias, then Hindi
  const exact = STATION_LIST.filter(s => normalizeName(s.name) === n);
  if (exact.length) return exact[0];
  const alias = STATION_LIST.find(s => s.aliases.some(a => normalizeName(a) === n));
  if (alias) return alias;
  const hindi = STATION_LIST.find(s => s.hindi && normalizeName(s.hindi) === n);
  return hindi || null;
}

/**
 * Rank stations for a search box. Matches name, aliases (old names) and Hindi names.
 * Returns [{ station, matched }] where matched is the alias that hit, if any.
 */
export function searchStations(query, limit = 12) {
  const q = normalizeName(query);
  if (!q) return [];
  const words = q.split(' ');
  const scored = [];
  for (const s of STATION_LIST) {
    const fields = [{ text: s.name, weight: 0 }, ...s.aliases.map(a => ({ text: a, weight: 1, alias: a }))];
    if (s.hindi) fields.push({ text: s.hindi, weight: 1 });
    let best = null;
    for (const f of fields) {
      const n = normalizeName(f.text);
      let score = null;
      if (n === q) score = 0;
      else if (n.startsWith(q)) score = 1;
      else if (n.split(' ').some(w => w.startsWith(q))) score = 2;
      else if (words.every(w => n.includes(w))) score = 3;
      if (score !== null) {
        score = score * 2 + f.weight;
        if (!best || score < best.score) best = { score, matched: f.alias || null };
      }
    }
    if (best) scored.push({ station: s, matched: best.matched, score: best.score });
  }
  scored.sort((a, b) => a.score - b.score || a.station.name.localeCompare(b.station.name));
  return scored.slice(0, limit).map(({ station, matched }) => ({ station, matched }));
}

/** Public, serialisable view of a station. */
export function stationSummary(st) {
  return {
    id: st.id,
    name: st.name,
    hindi: st.hindi,
    aliases: st.aliases,
    lines: st.lines.map(l => ({ key: l, name: LINES[l].name, color: LINES[l].color, text: LINES[l].text })),
    interchange: isInterchange(st),
    lat: st.lat ?? null,
    lng: st.lng ?? null,
  };
}

/** Stations of a line in running order (first service of the line, plus stations only on its other services). */
export function lineStations(lineKey) {
  const svcs = SERVICES.filter(s => s.line === lineKey);
  const out = [];
  for (const s of svcs) for (const id of s.stations) if (!out.includes(id)) out.push(id);
  return out.map(id => STATIONS[id]);
}

/** The ends of a service in a given direction ('+' = list order). */
export function serviceTerminal(service, dir) {
  if (service.circular) return null;
  return STATIONS[dir === '+' ? service.stations[service.stations.length - 1] : service.stations[0]];
}
