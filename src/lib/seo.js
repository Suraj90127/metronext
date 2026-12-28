// Shared SEO helpers: canonical site URL, route descriptions in plain language, popular stations.
import { planJourney } from './metro/router.js';
import { STATIONS, STATION_LIST, LINES } from './metro/network.js';
import { rupees } from './metro/fare.js';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mydelhimetro.in').replace(/\/$/, '');
export const SITE_NAME = 'MyDelhi Metro';

/** A fixed weekday, 10:00 AM IST: used for server-rendered (cacheable) route pages. */
export const REFERENCE_DATE = new Date('2026-12-02T04:30:00Z');

export function planReference(fromId, toId) {
  return planJourney(fromId, toId, { date: REFERENCE_DATE });
}

/** One-paragraph, human-readable description of a route. */
export function describeRoute(result, route = result.routes[0]) {
  const steps = [];
  route.legs.forEach(l => {
    if (l.type === 'ride') {
      const dir = l.circular ? (l.line === 'pink' ? `"${l.direction}" Circular (${l.direction === '+' ? 'clockwise' : 'anticlockwise'}, next stop ${l.nextStation})` : `(next stop ${l.nextStation})`) : `towards ${l.towards.join(' / ')}`;
      const plat = l.boardPlatform ? ` from Platform ${l.boardPlatform.replace('/', ' or ')}` : '';
      steps.push(`take the ${l.lineName} ${dir}${plat} at ${l.from} and travel ${l.stops} ${l.stops === 1 ? 'stop' : 'stops'} to ${l.to}`);
    } else if (l.type === 'interchange') {
      steps.push(`change at ${l.at}`);
    } else if (l.type === 'walk') {
      steps.push(`walk from ${l.from} to ${l.to} (about ${l.minutes} min)`);
    }
  });
  const first = steps.join(', then ');
  const split = route.fare.tickets > 1 && route.fare.complete ? ` in ${route.fare.tickets} tickets (${route.fare.parts.map(p => `${p.label} ₹${p.token}`).join(' + ')})` : '';
  const fare = route.fare.token ? ` The token fare is about ₹${route.fare.token}${split} (₹${rupees(route.fare.smartCard)} with a smart card)${route.fare.complete ? '' : ' plus a separate ticket for part of the trip'}.` : '';
  const changes = route.interchanges === 0 ? 'with no interchange' : `with ${route.interchanges} ${route.interchanges === 1 ? 'interchange' : 'interchanges'}`;
  return `From ${result.from.name}, ${first}. The journey covers ${route.stationsCount} stations ${changes} and takes about ${route.totalMinutes} minutes.${fare}`;
}

const shortLine = name => name.replace(/ \(.*\)$/, '');
const platformOf = p => p.replace('/', ' or ');

/** Search-result title for a route: the answer (time, changes, fare) is in the title itself. */
export function routeMetaTitle(result, route = result.routes[0]) {
  const changes = route.interchanges === 0 ? 'No Change' : `${route.interchanges} ${route.interchanges === 1 ? 'Change' : 'Changes'}`;
  const fare = route.fare.token ? `, ₹${route.fare.token}` : '';
  return `${result.from.name} to ${result.to.name} Metro Route: ${route.totalMinutes} Min, ${changes}${fare}`;
}

/** Search-result description: the steps in one line, then stations, time and fare. */
export function routeMetaDescription(result, route = result.routes[0]) {
  const parts = [];
  let first = true;
  for (const l of route.legs) {
    if (l.type === 'ride') {
      const plat = l.boardPlatform ? ` (Platform ${platformOf(l.boardPlatform)})` : '';
      parts.push(first ? `${shortLine(l.lineName)}${plat} from ${l.from}` : `${shortLine(l.lineName)}${plat}`);
      first = false;
    } else if (l.type === 'interchange') parts.push(`change at ${l.at}`);
    else if (l.type === 'walk') parts.push(`walk to ${l.to}`);
  }
  const own = (route.fare.parts || []).filter(p => p.token == null).map(p => p.label).join(' and ');
  const fare = route.fare.token
    ? ` Fare ₹${route.fare.token} (smart card ₹${rupees(route.fare.smartCard)})${own ? ` + ${own} ticket` : route.fare.tickets > 1 ? `, ${route.fare.tickets} tickets: ${route.fare.parts.map(p => `${p.label.replace(' (Aqua Line)', '')} ₹${p.token}`).join(' + ')}` : ''}.`
    : ` Needs a ${own || 'separate'} ticket.`;
  return `Take the ${parts.join(' → ')} and get off at ${result.to.name}. ${route.stationsCount} stations, about ${route.totalMinutes} min.${fare} Every stop and platform inside.`;
}

/** Busy stations used for internal links, static generation and the sitemap. */
export const POPULAR_STATION_IDS = [
  'rajiv-chowk', 'kashmere-gate', 'new-delhi', 'central-secretariat', 'hauz-khas', 'botanical-garden', 'noida-city-centre',
  'noida-sector-18', 'noida-electronic-city', 'millennium-city-centre-gurugram', 'dwarka-sector-21', 'janakpuri-west',
  'rajouri-garden', 'anand-vihar', 'vaishali', 'chandni-chowk', 'lajpat-nagar', 'saket', 'qutab-minar', 'mandi-house',
  'igi-airport-t3', 'terminal-1-igi-airport', 'kalkaji-mandir', 'netaji-subhash-place', 'azadpur', 'vishwavidyalaya',
  'karol-bagh', 'inderlok', 'majlis-park', 'dilli-haat-ina', 'nehru-place', 'mayur-vihar-i', 'yamuna-bank', 'welcome',
  'sikanderpur', 'cyber-city', 'shaheed-sthal-new-bus-adda', 'rithala', 'samaypur-badli', 'raja-nahar-singh-ballabhgarh',
  'brigadier-hoshiyar-singh', 'akshardham', 'lal-qila', 'jama-masjid', 'ito', 'aiims', 'pari-chowk', 'noida-sector-51',
].filter(id => STATIONS[id]);

export function popularPairs(limit = Infinity) {
  const ids = POPULAR_STATION_IDS;
  const out = [];
  for (const a of ids) for (const b of ids) if (a !== b) out.push([a, b]);
  return out.slice(0, limit);
}

/**
 * Pairs with exactly one busy station at either end ("Nangloi to Anand Vihar").
 * These long-tail routes already earn more clicks than popular-to-popular pairs,
 * but Google only finds them through links, so they get their own sitemap.
 */
export function longTailPairs() {
  const pop = new Set(POPULAR_STATION_IDS);
  const others = STATION_LIST.map(s => s.id).filter(id => !pop.has(id));
  const out = [];
  for (const a of POPULAR_STATION_IDS) for (const b of others) out.push([a, b], [b, a]);
  return out;
}

export function routeSlug(a, b) {
  return `${a}-to-${b}`;
}

export function parseRouteSlug(slug) {
  const parts = String(slug).split('-to-');
  // station ids never contain "-to-", so a valid slug splits into exactly two ids
  if (parts.length !== 2 || !STATIONS[parts[0]] || !STATIONS[parts[1]] || parts[0] === parts[1]) return null;
  return { from: STATIONS[parts[0]], to: STATIONS[parts[1]] };
}

export function lineNames(station) {
  return station.lines.map(l => LINES[l].name);
}
