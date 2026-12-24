// Line guide articles generated from the network data, so station lists and interchanges never drift from the route finder.
import { LINES, SERVICES, STATIONS, WALKWAY_INDEX, lineStations } from '../metro/network.js';
import { PEAK_HEADWAY, SERVICE_HOURS, TEMPORARY_NOTICES, formatClock } from '../metro/time.js';
import { NETWORK_UPDATED } from './meta.js';
import { NMRC_SLABS } from '../metro/fare.js';

const stationRange = (s, i) => {
  const from = i === 0 ? 1 : NMRC_SLABS[i - 1].upToStations + 1;
  if (s.upToStations === Infinity) return `${from} or more stations`;
  return from === s.upToStations ? `${from} station${from > 1 ? 's' : ''}` : `${from}–${s.upToStations} stations`;
};

const LINE_META = {
  red: { slug: 'red-line-delhi-metro', short: 'Red Line' },
  yellow: { slug: 'yellow-line-delhi-metro', short: 'Yellow Line' },
  blue: { slug: 'blue-line-delhi-metro', short: 'Blue Line' },
  green: { slug: 'green-line-delhi-metro', short: 'Green Line' },
  violet: { slug: 'violet-line-delhi-metro', short: 'Violet Line' },
  pink: { slug: 'pink-line-delhi-metro', short: 'Pink Line' },
  magenta: { slug: 'magenta-line-delhi-metro', short: 'Magenta Line' },
  grey: { slug: 'grey-line-delhi-metro', short: 'Grey Line' },
  airport: { slug: 'airport-express-line-delhi-metro', short: 'Airport Express Line' },
  aqua: { slug: 'aqua-line-noida-metro', short: 'Aqua Line' },
  rapid: { slug: 'rapid-metro-gurugram', short: 'Rapid Metro Gurugram' },
};

const SYSTEM_NOTE = {
  DMRC: 'It is run by Delhi Metro Rail Corporation (DMRC), so one token, QR ticket or smart card covers it together with every other DMRC line.',
  'DMRC-AE': 'It is run by DMRC but has its own fare table, so you need a separate ticket when you change to or from another line.',
  NMRC: 'It is run by Noida Metro Rail Corporation (NMRC), not DMRC, so you buy a separate ticket for it.',
  RAPID: 'It is a separate system from DMRC, so you need a separate ticket when you change at Sikanderpur.',
};

const listNames = names => (names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);
const link = st => `[${st.name}](/station/${st.id})`;

function serviceLine(svc) {
  const first = STATIONS[svc.stations[0]], last = STATIONS[svc.stations.at(-1)];
  if (svc.circular) return `Full ring of ${svc.stations.length} stations. Trains run both ways: the "+" Circular Line clockwise and the "−" Circular Line anticlockwise.`;
  if (svc.oneWay) return `One-way loop of ${svc.stations.length} stations starting at ${link(first)}.`;
  return `${link(first)} ↔ ${link(last)} (${svc.stations.length} stations)`;
}

function buildGuide(key) {
  const line = LINES[key];
  const meta = LINE_META[key];
  const stations = lineStations(key);
  const services = SERVICES.filter(s => s.line === key);
  const main = services[0];
  const interchanges = stations.filter(s => s.lines.length > 1);
  const walks = stations.flatMap(s => (WALKWAY_INDEX[s.id] || []).map(w => ({ from: s, to: STATIONS[w.to], minutes: w.minutes })));
  const [first, last] = SERVICE_HOURS[key] || [330, 1410];
  const notices = TEMPORARY_NOTICES.filter(n => services.some(s => s.id === n.service));
  const ends = main.circular ? null : [STATIONS[main.stations[0]], STATIONS[main.stations.at(-1)]];
  const otherLines = l => s => s.lines.filter(x => x !== l).map(x => LINES[x].name);

  const intro = main.circular
    ? `The ${line.name} now runs as a full ring around Delhi, with ${stations.length} stations in all.`
    : `The ${line.name} runs between ${ends[0].name} and ${ends[1].name}${services.length > 1 ? ', with a branch' + (services.length > 2 ? 'es' : '') : ''}, and has ${stations.length} stations.`;

  const body = [
    { p: `${intro} ${SYSTEM_NOTE[line.system]} Below you will find every station in running order, the interchange stations, typical timings and the most useful routes, all checked against the network as it runs in ${NETWORK_UPDATED}.` },
    { note: `Planning a trip on the ${line.name}? Use the [route finder](/route-planner) to see the exact platform, direction and number of stops for your journey.` },
    { h2: `${line.name} route and termini` },
    { ul: services.map(serviceLine) },
    { h2: `All ${stations.length} stations on the ${line.name}` },
    { p: 'Stations are listed in running order. Coloured dots show the other lines you can change to.' },
    { stations: key },
    { h2: `${line.name} interchange stations` },
    interchanges.length
      ? { ul: interchanges.map(s => `${link(s)}: change for the ${listNames(otherLines(key)(s))}`) }
      : { p: `The ${line.name} has no interchange station inside a single building.` },
    ...(walks.length ? [{ p: `Walkway connections: ${walks.map(w => `${link(w.from)} to ${link(w.to)} (about ${w.minutes} min on foot)`).join('; ')}.` }] : []),
    { h2: `${line.name} timings and frequency` },
    { p: `The first trains leave the terminal stations at about ${formatClock(first)} and the last trains at about ${formatClock(last)}. In peak hours (about 8–11 AM and 5–8 PM on weekdays) a train comes roughly every ${PEAK_HEADWAY[key] ?? 5} minutes; at other times expect a gap of a few minutes more. Exact first and last train times differ from station to station.` },
    ...notices.map(n => ({ note: n.note })),
    { h2: `${line.name} fare` },
    ...(line.system === 'NMRC' ? [
      { p: 'The Aqua Line fare depends on the number of stations you travel, not the distance. You need a separate ticket (token, QR ticket or NMRC card); a Delhi Metro token or QR ticket is not valid here. Sundays and 26 January, 15 August and 2 October are cheaper, and a smart card gives 10% off.' },
      { table: { head: ['Stations travelled', 'Monday–Saturday', 'Sunday & holidays'], rows: NMRC_SLABS.map((sl, i) => [stationRange(sl, i), `₹${sl.normal}`, `₹${sl.sunday}`]) } },
      { note: 'Fares as listed in published NMRC fare charts in December 2026. Check the fare shown at the ticket counter if it differs.' },
    ] : [line.system === 'DMRC'
      ? { p: 'Fares follow the DMRC distance slabs: ₹11 up to 2 km, ₹21 (2–5 km), ₹32 (5–12 km), ₹43 (12–21 km), ₹54 (21–32 km) and ₹64 above 32 km. Sundays and national holidays are one slab cheaper, and smart cards get 10–20% off. See the [full fare chart](/blogs/delhi-metro-fare-chart-2026).' }
      : { p: `${SYSTEM_NOTE[line.system]} Check the fare at the ticket counter or in the operator's app before you travel.` }]),
    { h2: `Popular ${line.name} routes` },
    { routes: popularPairs(key, stations, interchanges, ends) },
  ];

  const faq = [
    { q: `How many stations are there on the ${line.name}?`, a: `The ${line.name} has ${stations.length} stations${services.length > 1 ? ' across its main line and branches' : ''}.` },
    ends
      ? { q: `What are the first and last stations of the ${line.name}?`, a: `The ${line.name} runs from ${ends[0].name} to ${ends[1].name}${services.length > 1 ? `. ${services.slice(1).map(s => `A branch runs ${STATIONS[s.stations[0]].name} to ${STATIONS[s.stations.at(-1)].name}`).join('. ')}` : ''}.` }
      : { q: `Is the ${line.name} a circular line?`, a: `Yes. The ${line.name} runs as a ring with trains in both directions: "+" clockwise and "−" anticlockwise.` },
    { q: `Which are the interchange stations on the ${line.name}?`, a: interchanges.length ? `${listNames(interchanges.map(s => `${s.name} (${listNames(otherLines(key)(s))})`))}.` : `There is no in-station interchange on the ${line.name}.` },
    { q: `What are the ${line.name} timings?`, a: `Trains run from about ${formatClock(first)} to about ${formatClock(last)}, every ${PEAK_HEADWAY[key] ?? 5} minutes or so in peak hours.` },
    ...(line.system === 'NMRC' ? [
      { q: 'What is the Noida Metro Aqua Line fare?', a: `From ₹${NMRC_SLABS[0].normal} for one station to ₹${NMRC_SLABS.at(-1).normal} for ${NMRC_SLABS.at(-2).upToStations + 1} or more stations (Monday–Saturday). Sundays and national holidays are cheaper (₹${NMRC_SLABS[0].sunday}–₹${NMRC_SLABS.at(-1).sunday}) and a smart card gives 10% off.` },
      { q: 'Can I use my Delhi Metro card on the Noida Aqua Line?', a: 'The Aqua Line is run by NMRC, so you need a separate ticket. Change from the Blue Line at Noida Sector 52 to Noida Sector 51 by the walkway and buy an Aqua Line ticket there.' },
    ] : []),
  ];

  const title = key === 'aqua' ? `Noida Metro Aqua Line 2026: All ${stations.length} Stations, Route, Timings & Fare`
    : key === 'rapid' ? `Rapid Metro Gurugram 2026: All ${stations.length} Stations, Route & Timings`
    : `${meta.short} Delhi Metro 2026: Route, All ${stations.length} Stations, Interchanges & Timings`;

  return {
    slug: meta.slug,
    category: 'metro-lines',
    title,
    shortTitle: `${line.name} guide`,
    description: `${line.name} ${key === 'aqua' || key === 'rapid' ? '' : 'Delhi Metro '}guide: ${main.circular ? 'ring route' : `${ends[0].name} to ${ends[1].name}`}, all ${stations.length} stations in order, ${interchanges.length} interchange stations, timings, frequency and fare (updated ${NETWORK_UPDATED}).`.replace(/\s+/g, ' '),
    tags: [line.name, 'Stations list', 'Interchanges', 'Timings'],
    color: line.color,
    line: key,
    body,
    faq,
  };
}

function popularPairs(key, stations, interchanges, ends) {
  const pairs = [];
  if (ends) pairs.push([ends[0].id, ends[1].id]);
  const hubs = interchanges.slice(0, 4);
  for (let i = 0; i + 1 < hubs.length && pairs.length < 4; i += 2) pairs.push([hubs[i].id, hubs[i + 1].id]);
  if (pairs.length < 3 && stations.length > 4) pairs.push([stations[1].id, stations[stations.length - 2].id]);
  return pairs.filter(([a, b]) => a !== b);
}

export const LINE_GUIDES = Object.keys(LINE_META).filter(k => LINES[k]).map(buildGuide);
export const LINE_GUIDE_SLUG = Object.fromEntries(Object.entries(LINE_META).map(([k, v]) => [k, v.slug]));
