// Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES, STATIONS, STATION_LIST, LINES, getStation, searchStations } from '../src/lib/metro/network.js';
import { planJourney } from '../src/lib/metro/router.js';
import { dmrcTokenFare, smartCardFare } from '../src/lib/metro/fare.js';
import { istParts, isSundayFareDay, isPeak, isOffPeakDiscount } from '../src/lib/metro/time.js';
import { parseRouteSlug, routeSlug, planReference, popularPairs, longTailPairs, routeMetaTitle, routeMetaDescription } from '../src/lib/seo.js';
import { shareLink, shareMessage, whatsappUrl } from '../src/lib/shareRoute.js';

const WEEKDAY_10AM = new Date('2026-12-02T04:30:00Z'); // Wednesday 10:00 IST
const plan = (a, b) => {
  const r = planJourney(a, b, { date: WEEKDAY_10AM });
  assert.ok(r.ok, `${a} -> ${b}: ${r.error}`);
  return r;
};
/** Ride legs of the best route as [lineKey, fromName, toName]. */
const rides = (a, b, i = 0) => plan(a, b).routes[i].legs.filter(l => l.type === 'ride').map(l => [l.line, l.from, l.to]);

// ---------------------------------------------------------------- data integrity
test('every service references known stations without duplicates', () => {
  for (const s of SERVICES) {
    assert.ok(LINES[s.line], `line ${s.line}`);
    assert.equal(new Set(s.stations).size, s.stations.length, `duplicate in ${s.id}`);
    for (const id of s.stations) assert.ok(STATIONS[id], `${s.id}: ${id}`);
  }
});

test('every station has a Hindi name and belongs to a line', () => {
  for (const s of STATION_LIST) {
    assert.ok(s.hindi, `Hindi name missing for ${s.name}`);
    assert.ok(s.lines.length >= 1);
  }
});

test('station ids never contain "-to-" (route slugs stay unambiguous)', () => {
  for (const s of STATION_LIST) assert.ok(!s.id.includes('-to-'), s.id);
});

test('line lengths match the operational network (Dec 2026)', () => {
  const count = id => SERVICES.find(s => s.id === id).stations.length;
  assert.equal(count('red'), 29);
  assert.equal(count('yellow'), 37);
  assert.equal(count('blue-noida'), 50);
  assert.equal(count('blue-vaishali') - 34, 7); // Laxmi Nagar ... Vaishali after Yamuna Bank
  assert.equal(count('violet'), 34);
  assert.equal(count('pink-ring'), 42); // 43 ring stations minus Soorghat, which trains skip
  assert.equal(count('pink-shiv-vihar'), 4);
  assert.equal(count('magenta-main'), 26); // Krishna Park Extension ... Botanical Garden
  assert.equal(count('magenta-north'), 7); // Deepali Chowk ... Majlis Park
  assert.equal(count('green-inderlok'), 22);
  assert.equal(count('airport'), 7);
  assert.equal(count('grey'), 4);
  assert.equal(count('aqua'), 21);
});

test('known interchange stations connect the right lines', () => {
  const expect = {
    'rajiv-chowk': ['yellow', 'blue'], 'kashmere-gate': ['red', 'yellow', 'violet'], 'central-secretariat': ['yellow', 'violet'],
    'mandi-house': ['blue', 'violet'], 'hauz-khas': ['yellow', 'magenta'], 'dilli-haat-ina': ['yellow', 'pink'],
    'new-delhi': ['yellow', 'airport'], 'inderlok': ['red', 'green'], 'kirti-nagar': ['blue', 'green'], 'rajouri-garden': ['blue', 'pink'],
    'netaji-subhash-place': ['red', 'pink'], 'azadpur': ['yellow', 'pink'], 'welcome': ['red', 'pink'], 'lajpat-nagar': ['violet', 'pink'],
    'mayur-vihar-i': ['blue', 'pink'], 'anand-vihar': ['blue', 'pink'], 'karkarduma': ['blue', 'pink'], 'botanical-garden': ['blue', 'magenta'],
    'janakpuri-west': ['blue', 'magenta'], 'kalkaji-mandir': ['violet', 'magenta'], 'dwarka-sector-21': ['blue', 'airport'],
    'dwarka-kakrola': ['blue', 'grey'], 'punjabi-bagh-west': ['green', 'pink'], 'majlis-park': ['pink', 'magenta'],
    'haiderpur-badli-mor': ['yellow', 'magenta'], 'sikanderpur': ['yellow', 'rapid'],
  };
  for (const [id, lines] of Object.entries(expect)) {
    assert.ok(STATIONS[id], id);
    assert.deepEqual([...STATIONS[id].lines].sort(), [...lines].sort(), id);
  }
});

test('Madhuban Chowk on Red and Magenta are separate (interchange not open yet)', () => {
  assert.ok(STATIONS['madhuban-chowk'].lines.includes('red'));
  assert.deepEqual(STATIONS['madhuban-chowk-magenta'].lines, ['magenta']);
});

test('stations that are not open are absent', () => {
  for (const name of ['Soorghat', 'Pushpanjali', 'Keshopur', 'Nabi Karim', 'Sangam Vihar', 'Narela Sector A-7']) {
    assert.equal(getStation(name), null, name);
  }
});

// ---------------------------------------------------------------- search & renamed stations
test('old and alternative names resolve to current stations', () => {
  const cases = {
    'Pitampura': 'Madhuban Chowk', 'Rohini East': 'Rohini', 'Rohini West': 'Dr. Baba Saheb Ambedkar Hospital',
    'Udyog Bhawan': 'Seva Teerth', 'HUDA City Centre': 'Millennium City Centre Gurugram', 'Dwarka': 'Dwarka-Kakrola',
    'Mayur Vihar Pocket 1': 'Shree Ram Mandir Mayur Vihar', 'INA': 'Dilli Haat - INA', 'GTB Nagar': 'Guru Tegh Bahadur Nagar',
    'Pragati Maidan': 'Supreme Court', 'IGI Airport': 'IGI Airport (T3)', 'राजीव चौक': 'Rajiv Chowk', 'rajiv-chowk': 'Rajiv Chowk',
  };
  for (const [input, name] of Object.entries(cases)) assert.equal(getStation(input)?.name, name, input);
});

test('search ranks prefix matches first and matches Hindi', () => {
  assert.equal(searchStations('rajiv')[0].station.id, 'rajiv-chowk');
  assert.equal(searchStations('hauz')[0].station.id, 'hauz-khas');
  assert.equal(searchStations('कश्मीरी')[0].station.id, 'kashmere-gate');
  assert.equal(searchStations('pitampura')[0].station.id, 'madhuban-chowk');
});

// ---------------------------------------------------------------- routing
test('direct routes stay on one line', () => {
  assert.deepEqual(rides('Rajiv Chowk', 'Hauz Khas'), [['yellow', 'Rajiv Chowk', 'Hauz Khas']]);
  assert.deepEqual(rides('Lajpat Nagar', 'Kashmere Gate'), [['violet', 'Lajpat Nagar', 'Kashmere Gate']]);
  assert.deepEqual(rides('Hauz Khas', 'Kalkaji Mandir'), [['magenta', 'Hauz Khas', 'Kalkaji Mandir']]);
  assert.deepEqual(rides('Krishna Park Extension', 'Botanical Garden'), [['magenta', 'Krishna Park Extension', 'Botanical Garden']]);
  assert.deepEqual(rides('Mundka', 'Kirti Nagar'), [['green', 'Mundka', 'Kirti Nagar']]);
  assert.deepEqual(rides('Rajiv Chowk', 'Vaishali'), [['blue', 'Rajiv Chowk', 'Vaishali']]);
  assert.deepEqual(rides('New Delhi', 'IGI Airport'), [['airport', 'New Delhi', 'IGI Airport (T3)']]);
});

test('Airport Express is not suggested for ordinary Blue Line trips', () => {
  assert.deepEqual(rides('Dwarka Sector 21', 'Noida Electronic City'), [['blue', 'Dwarka Sector 21', 'Noida Electronic City']]);
});

test('Pink Line ring uses the new northern section', () => {
  const r = plan('Burari', 'Welcome').routes[0];
  const leg = r.legs.find(l => l.type === 'ride');
  assert.equal(leg.line, 'pink');
  assert.equal(r.interchanges, 0);
  assert.ok(leg.stations.some(s => s.name === 'Yamuna Vihar'), 'goes via Yamuna Vihar');
  assert.ok(!leg.stations.some(s => s.name === 'Soorghat'), 'skips Soorghat');
});

test('Shiv Vihar shuttle needs a change at Maujpur - Babarpur', () => {
  const r = plan('Shiv Vihar', 'Yamuna Vihar').routes[0];
  assert.equal(r.interchanges, 1);
  assert.equal(r.legs.find(l => l.type === 'interchange').at, 'Maujpur - Babarpur');
});

test('branch changes happen at the junction', () => {
  const vai = plan('Noida Sector 62', 'Vaishali').routes[0];
  assert.equal(vai.legs.find(l => l.type === 'interchange').at, 'Yamuna Bank');
  const grn = plan('Kirti Nagar', 'Inderlok').routes[0];
  assert.equal(grn.legs.find(l => l.type === 'interchange').at, 'Ashok Park Main');
});

test('multi-line journeys pick sensible interchanges', () => {
  const kgBg = plan('Kashmere Gate', 'Botanical Garden').routes[0];
  assert.equal(kgBg.interchanges, 1);
  assert.equal(kgBg.legs.filter(l => l.type === 'ride').at(-1).line, 'blue');

  assert.deepEqual(rides('Najafgarh', 'Janakpuri West'), [['grey', 'Najafgarh', 'Dwarka-Kakrola'], ['blue', 'Dwarka-Kakrola', 'Janakpuri West']]);
  assert.deepEqual(rides('Majlis Park', 'Bhalaswa'), [['magenta', 'Majlis Park', 'Bhalaswa']]);
  assert.deepEqual(rides('HUDA City Centre', 'Cyber City'), [['yellow', 'Millennium City Centre Gurugram', 'Sikanderpur'], ['rapid', 'Sikanderpur', 'Cyber City']]);
});

test('Noida Metro transfer uses the Sector 52 / Sector 51 walkway', () => {
  const r = plan('Noida City Centre', 'Pari Chowk').routes[0];
  const walk = r.legs.find(l => l.type === 'walk');
  assert.ok(walk);
  assert.equal(walk.from, 'Noida Sector 52');
  assert.equal(walk.to, 'Noida Sector 51');
  assert.equal(r.fare.tickets, 2, 'Aqua Line needs a separate ticket');
  assert.ok(r.fare.parts.some(p => p.system === 'NMRC' && p.token >= 10));
});

test('directions name the real terminal stations', () => {
  const leg = plan('Rajiv Chowk', 'Hauz Khas').routes[0].legs[0];
  assert.deepEqual(leg.towards, ['Millennium City Centre Gurugram']);
  const blue = plan('Dwarka-Kakrola', 'Janakpuri West').routes[0].legs[0];
  assert.deepEqual([...blue.towards].sort(), ['Noida Electronic City', 'Vaishali']);
});

test('every station can reach Rajiv Chowk and back', () => {
  for (const s of STATION_LIST) {
    if (s.id === 'rajiv-chowk') continue;
    assert.ok(planJourney(s.id, 'rajiv-chowk', { date: WEEKDAY_10AM }).ok, `${s.name} -> Rajiv Chowk`);
    assert.ok(planJourney('rajiv-chowk', s.id, { date: WEEKDAY_10AM }).ok, `Rajiv Chowk -> ${s.name}`);
  }
});

test('route totals are internally consistent', () => {
  const r = plan('Rithala', 'Botanical Garden').routes[0];
  const rideLegs = r.legs.filter(l => l.type === 'ride');
  assert.equal(r.stops, rideLegs.reduce((a, l) => a + l.stops, 0));
  assert.equal(r.interchanges, rideLegs.length - 1);
  for (let i = 1; i < rideLegs.length; i++) assert.equal(rideLegs[i].from, rideLegs[i - 1].to);
  assert.ok(r.totalMinutes > 40 && r.totalMinutes < 120, `${r.totalMinutes} min`);
});

test('bad input is rejected', () => {
  assert.equal(planJourney('Nowhere', 'Rajiv Chowk').ok, false);
  assert.equal(planJourney('Rajiv Chowk', 'Rajiv Chowk').ok, false);
});

// ---------------------------------------------------------------- fare & time
test('DMRC fare slabs (25 Aug 2025)', () => {
  assert.deepEqual([1, 3, 8, 15, 25, 40].map(km => dmrcTokenFare(km)), [11, 21, 32, 43, 54, 64]);
  assert.deepEqual([1, 3, 8, 15, 25, 40].map(km => dmrcTokenFare(km, true)), [11, 11, 21, 32, 43, 54]);
  assert.equal(smartCardFare(43, false), 38.7);
  assert.equal(smartCardFare(43, true), 34.4);
});

test('IST clock, Sunday fares, peak and off-peak windows', () => {
  const p = istParts(new Date('2026-12-06T03:00:00Z')); // Sunday 8:30 IST
  assert.equal(p.weekday, 0);
  assert.equal(p.minutes, 8 * 60 + 30);
  assert.ok(isSundayFareDay(p));
  assert.ok(!isPeak(p));
  assert.ok(isSundayFareDay(istParts(new Date('2027-01-26T06:00:00Z'))));
  const wed9 = istParts(new Date('2026-12-02T03:30:00Z'));
  assert.ok(isPeak(wed9));
  assert.ok(!isOffPeakDiscount(wed9));
  assert.ok(isOffPeakDiscount(istParts(new Date('2026-12-02T08:30:00Z')))); // 2 PM
});

test('route slugs round-trip', () => {
  assert.equal(routeSlug('rajiv-chowk', 'hauz-khas'), 'rajiv-chowk-to-hauz-khas');
  assert.deepEqual(Object.values(parseRouteSlug('rajiv-chowk-to-hauz-khas')).map(s => s.id), ['rajiv-chowk', 'hauz-khas']);
  assert.equal(parseRouteSlug('rajiv-chowk-to-rajiv-chowk'), null);
  assert.equal(parseRouteSlug('nowhere-to-hauz-khas'), null);
});

test('platform numbers match published station layouts', () => {
  const P = id => STATIONS[id].platforms;
  assert.deepEqual(P('rajiv-chowk').yellow, { '+': '1', '-': '2' });
  assert.deepEqual(P('rajiv-chowk').blue, { '+': '3', '-': '4' });
  assert.deepEqual(P('central-secretariat').yellow, { '+': '1', '-': '2' });
  assert.deepEqual(P('central-secretariat').violet, { '+': '3', '-': '4' });
  assert.deepEqual(P('majlis-park')['pink-ring'], { '+': '2/4', '-': '1/3' });
  assert.equal(P('majlis-park')['magenta-north']['-'], '5');
  assert.equal(P('azadpur')['pink-ring']['+'], '4');
  assert.deepEqual(P('hauz-khas')['magenta-main'], { '+': '3', '-': '4' });
});

test('route legs carry the platform for the travel direction', () => {
  const r = plan('rajiv-chowk', 'hauz-khas');
  const ride = r.routes[0].legs.find(l => l.type === 'ride');
  assert.equal(ride.line, 'yellow');
  assert.equal(ride.boardPlatform, '1');
  const back = plan('hauz-khas', 'rajiv-chowk').routes[0].legs.find(l => l.type === 'ride');
  assert.equal(back.boardPlatform, '2');
  // Every platform shown must be one listed for that station
  for (const [a, b] of [['majlis-park', 'lajpat-nagar'], ['dwarka-sector-21', 'noida-city-centre'], ['azadpur', 'hauz-khas']]) {
    for (const leg of plan(a, b).routes[0].legs.filter(l => l.type === 'ride' && l.boardPlatform)) {
      const all = Object.values(getStation(leg.from).platforms).flatMap(o => Object.values(o));
      assert.ok(all.includes(leg.boardPlatform), `${leg.from} platform ${leg.boardPlatform}`);
    }
  }
});

test('blog: every line has a guide, slugs are unique and internal links resolve', async () => {
  const { POSTS, COVERED_LINES, ALL_LINES } = await import('../src/lib/blog/posts.js');
  const { STATIONS } = await import('../src/lib/metro/network.js');
  for (const l of ALL_LINES) assert.ok(COVERED_LINES.has(l), `no guide for ${l}`);
  const slugs = new Set(POSTS.map(p => p.slug));
  assert.equal(slugs.size, POSTS.length);
  const fs = await import('node:fs');
  const staticPages = new Set(['/', '/route-planner', '/stations', '/delhi-metro-fare', '/delhi-metro-map', '/blogs', '/smart-card', '/about',
    '/places/red-fort-delhi', '/places/india-gate', '/places/qutub-minar']);
  const footer = fs.readFileSync(new URL('../src/components/Footer.jsx', import.meta.url), 'utf8');
  const hrefs = [...JSON.stringify(POSTS).matchAll(/\]\((\/[^)]+)\)/g)].map(m => m[1])
    .concat([...footer.matchAll(/\['(\/blogs\/[^']+)'/g)].map(m => m[1]));
  const { PLACE_BY_SLUG } = await import('../src/lib/places.js');
  for (const h of hrefs) {
    if (h.startsWith('/station/')) assert.ok(STATIONS[h.slice(9)], h);
    else if (h.startsWith('/blogs/')) assert.ok(slugs.has(h.slice(7)), h);
    else if (h === '/places' || h.startsWith('/places/')) assert.ok(h === '/places' || PLACE_BY_SLUG[h.slice(8)], h);
    else assert.ok(staticPages.has(h), h);
  }
  for (const p of POSTS) {
    assert.ok(p.title.length <= 90 && p.description.length <= 200, p.slug);
    assert.ok(p.faq?.length, `${p.slug} has no FAQ`);
  }
});

test('share: message lists every ride and change, and the link reopens the same option', () => {
  const r = plan('noida-city-centre', 'millennium-city-centre-gurugram');
  for (const route of r.routes) {
    const link = shareLink('https://mydelhimetro.in', r, route);
    const msg = shareMessage(r, route, link);
    const rides = route.legs.filter(l => l.type === 'ride');
    for (const leg of rides) {
      assert.ok(msg.includes(`*${leg.lineName.toUpperCase()}*`), leg.lineName);
      assert.ok(msg.includes(`Board at *${leg.from}*`) && msg.includes(`Get off at *${leg.to}*`), leg.from);
    }
    assert.equal((msg.match(/\*STEP \d+\*/g) || []).length, rides.length);
    assert.equal((msg.match(/🔄/g) || []).length, route.legs.filter(l => l.type === 'interchange').length);
    assert.ok(msg.includes(`\n${link}\n`));
    assert.ok(!/undefined|null/.test(msg), msg);
    const url = new URL(link);
    assert.equal(url.pathname, `/route/${routeSlug(r.from.id, r.to.id)}`);
    assert.equal(url.searchParams.get('via'), route.modes.includes('fastest') ? null : 'fewest');
    assert.ok(parseRouteSlug(url.pathname.slice(7)));
    assert.equal(decodeURIComponent(whatsappUrl(msg).split('?text=')[1]), msg);
  }
  // circular Pink Line has no terminus to quote
  const ring = plan('majlis-park', 'mayur-vihar-i');
  assert.ok(!/null|undefined/.test(shareMessage(ring, ring.routes[0], 'x')));
});

test('seo: route titles and descriptions carry the answer and never leak undefined', () => {
  for (const [a, b] of popularPairs(400)) {
    const r = planReference(a, b);
    assert.ok(r.ok, `${a}->${b}`);
    const t = routeMetaTitle(r), d = routeMetaDescription(r);
    assert.ok(t.startsWith(`${r.from.name} to ${r.to.name} Metro Route: `), t);
    assert.ok(/\d+ Min/.test(t), t);
    assert.ok(d.includes(`get off at ${r.to.name}`), d);
    assert.ok(!/undefined|null|NaN/.test(t + d), t + d);
  }
});

test('fare: Noida Aqua Line is priced by stations and counted as its own ticket', async () => {
  const { planReference } = await import('../src/lib/seo.js');
  const { nmrcTokenFare } = await import('../src/lib/metro/fare.js');
  assert.equal(nmrcTokenFare(1), 10);
  assert.equal(nmrcTokenFare(2), 15);
  assert.equal(nmrcTokenFare(6), 20);
  assert.equal(nmrcTokenFare(16), 40);
  assert.equal(nmrcTokenFare(20), 50);
  assert.equal(nmrcTokenFare(20, true), 40);
  const aquaOnly = planReference('noida-sector-51', 'pari-chowk').routes[0];
  assert.equal(aquaOnly.fare.complete, true);
  assert.equal(aquaOnly.fare.tickets, 1);
  assert.equal(aquaOnly.fare.token, nmrcTokenFare(aquaOnly.legs.find(l => l.type === 'ride').stops));
  const mixed = planReference('rajiv-chowk', 'knowledge-park-ii').routes[0];
  assert.equal(mixed.fare.tickets, 2);
  assert.equal(mixed.fare.token, mixed.fare.parts.reduce((a, p) => a + p.token, 0));
});

test('places: every place points at real stations and is findable by name', async () => {
  const { PLACES, searchPlaces } = await import('../src/lib/places.js');
  const slugs = new Set();
  for (const p of PLACES) {
    assert.ok(!slugs.has(p.slug), `duplicate place ${p.slug}`);
    slugs.add(p.slug);
    assert.ok(p.stations.length > 0, p.slug);
    for (const s of p.stations) assert.ok(s.station && s.station.lines.length, `${p.slug} -> ${s.id}`);
    assert.ok(p.stations[0].km == null || p.stations[0].km < 3, `${p.slug} nearest station is ${p.stations[0].km} km away`);
  }
  assert.equal(searchPlaces('india gate')[0].slug, 'india-gate');
  assert.equal(searchPlaces('mall of india')[0].slug, 'dlf-mall-of-india');
  assert.equal(searchPlaces('lotus')[0].stations[0].id, 'kalkaji-mandir');
});

test('long-tail route sitemap: valid, unique, no overlap with the main sitemap', () => {
  const tail = longTailPairs();
  const slugs = tail.map(([a, b]) => routeSlug(a, b));
  assert.equal(new Set(slugs).size, slugs.length, 'no duplicates');
  assert.ok(slugs.length < 50000, 'one sitemap file holds at most 50,000 URLs');
  const main = new Set(popularPairs().map(([a, b]) => routeSlug(a, b)));
  for (const s of slugs) {
    assert.ok(!main.has(s), `${s} is already in /sitemap.xml`);
    assert.ok(parseRouteSlug(s), `${s} parses`);
  }
  assert.ok(slugs.includes('nangloi-to-anand-vihar'));
});
