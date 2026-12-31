import React from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { LINES, SERVICES, STATIONS, STATION_LIST, WALKWAY_INDEX, getStation, serviceTerminal } from '../../../lib/metro/network';
import { SITE_URL, POPULAR_STATION_IDS, planReference, routeSlug } from '../../../lib/seo';
import { fareText } from '../../../lib/shareRoute';
import { PLACES, accessText } from '../../../lib/places';
import JourneyPlanner from '../../../components/journey/JourneyPlanner';
import NewYearNotice from '../../../components/NewYearNotice';
import { LINE_GUIDE_SLUG } from '../../../lib/blog/lineGuides';

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return STATION_LIST.map(s => ({ id: s.id }));
}

function resolve(id) {
  if (STATIONS[id]) return { station: STATIONS[id], canonical: true };
  const st = getStation(String(id).replace(/-metro-station$/, '').replace(/-/g, ' '));
  return st ? { station: st, canonical: false } : null;
}

/** For each service at this station: neighbours and the platform for each direction. */
function serviceRows(st) {
  const rows = [];
  const seen = new Set();
  for (const svc of SERVICES) {
    const i = svc.stations.indexOf(st.id);
    if (i < 0) continue;
    const n = svc.stations.length;
    for (const dir of svc.oneWay ? ['+'] : ['+', '-']) {
      const j = dir === '+' ? i + 1 : i - 1;
      const nextId = svc.circular ? svc.stations[(j + n) % n] : svc.stations[j];
      if (!nextId) continue;
      const terminal = serviceTerminal(svc, dir);
      const key = `${svc.line}|${nextId}`;
      const platform = st.platforms?.[svc.group]?.[dir] || null;
      const existing = rows.find(r => r.key === key);
      if (existing) {
        if (terminal && !existing.towards.includes(terminal.name)) existing.towards.push(terminal.name);
        continue;
      }
      if (seen.has(`${svc.id}|${dir}`)) continue;
      seen.add(`${svc.id}|${dir}`);
      rows.push({ key, line: svc.line, dir, next: STATIONS[nextId], towards: terminal ? [terminal.name] : [], circular: svc.circular, platform });
    }
  }
  return rows;
}

const shortName = l => LINES[l].name.replace(/ \(.*\)$/, '');
const listJoin = xs => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

// Big destinations people travel to: shown with time and fare on every station page.
const HUBS = ['new-delhi', 'rajiv-chowk', 'kashmere-gate', 'anand-vihar', 'hauz-khas', 'noida-city-centre', 'millennium-city-centre-gurugram', 'igi-airport-t3', 'botanical-garden', 'dwarka-sector-21'];

function hubTrips(st, limit = 8) {
  const out = [];
  for (const id of HUBS) {
    if (id === st.id || out.length >= limit) continue;
    const r = planReference(st.id, id);
    if (!r.ok) continue;
    const route = r.routes[0];
    out.push({ to: STATIONS[id], minutes: route.totalMinutes, changes: route.interchanges, fare: fareText(route.fare) });
  }
  return out;
}

/** Every other station, grouped by first letter: [{ letter, ids }]. */
function allRoutesAZ(fromId) {
  const groups = new Map();
  const others = STATION_LIST.filter(s => s.id !== fromId).sort((a, b) => a.name.localeCompare(b.name, 'en'));
  for (const s of others) {
    const letter = /[a-z]/i.test(s.name[0]) ? s.name[0].toUpperCase() : '#';
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(s.id);
  }
  return [...groups].map(([letter, ids]) => ({ letter, ids }));
}

function nearbyStations(st, limit = 4) {
  if (st.lat == null) return [];
  const rad = d => (d * Math.PI) / 180;
  const km = s => {
    const dLat = rad(s.lat - st.lat), dLng = rad(s.lng - st.lng);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(st.lat)) * Math.cos(rad(s.lat)) * Math.sin(dLng / 2) ** 2;
    return 6371 * 2 * Math.asin(Math.sqrt(h));
  };
  return STATION_LIST.filter(s => s.id !== st.id && s.lat != null)
    .map(s => ({ station: s, km: km(s) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);
}

/** One-paragraph answer to "which line / where is X metro station". */
function summary(st, rows) {
  const lines = st.lines.map(l => `${LINES[l].name}`);
  const parts = [`${st.name} is ${st.lines.length > 1 ? 'an interchange' : 'a'} metro station on the ${listJoin(lines)}.`];
  for (const l of st.lines) {
    const rs = rows.filter(r => r.line === l);
    if (!rs.length) continue;
    const dirs = rs.map(r => (r.circular ? `${r.next.name} (${r.dir === '+' ? 'clockwise' : 'anticlockwise'})` : `${r.next.name} (towards ${r.towards.join(' / ') || r.next.name})`));
    parts.push(`On the ${shortName(l)} the next ${dirs.length > 1 ? 'stations are' : 'station is'} ${listJoin(dirs)}.`);
  }
  return parts.join(' ');
}

function faqs(st, rows, trips, near) {
  const lines = listJoin(st.lines.map(l => LINES[l].name));
  const out = [{ q: `Which line is ${st.name} metro station on?`, a: `${st.name} is on the ${lines}.${st.lines.length > 1 ? ' It is an interchange station, so you can change lines here without buying a new ticket.' : ''}` }];
  const withPlatform = rows.filter(r => r.platform && !r.circular);
  if (withPlatform.length) {
    out.push({ q: `Which platform should I use at ${st.name}?`, a: withPlatform.map(r => `Platform ${r.platform.replace('/', ' or ')} for ${shortName(r.line)} trains towards ${r.towards.join(' / ') || r.next.name}`).join('; ') + '.' });
  }
  const t = trips[0];
  if (t) out.push({ q: `What is the metro fare from ${st.name} to ${t.to.name}?`, a: `The token fare is ${t.fare} and the trip takes about ${t.minutes} minutes with ${t.changes === 0 ? 'no change' : `${t.changes} change${t.changes > 1 ? 's' : ''}`}. A smart card gives 10–20% off.` });
  if (near.length) out.push({ q: `Which metro stations are near ${st.name}?`, a: `${listJoin(near.slice(0, 3).map(n => `${n.station.name} (${n.km.toFixed(1)} km)`))}, measured in a straight line.` });
  out.push({ q: `${st.name} metro station kis line par hai?`, a: `${st.name} metro station ${listJoin(st.lines.map(l => shortName(l)))} par hai.${st.lines.length > 1 ? ' Ye interchange station hai, yahan line badal sakte hain.' : ''}` });
  return out;
}

export function generateMetadata({ params }) {
  const r = resolve(params.id);
  if (!r) return { title: 'Station not found', robots: { index: false } };
  const st = r.station;
  const lines = st.lines.map(l => LINES[l].name).join(', ');
  const shortLines = st.lines.map(l => LINES[l].name.replace(/ \(.*\)$/, '')).join(', ');
  const place = PLACES.find(p => p.stations[0]?.station.id === st.id);
  const title = `${st.name} Metro Station (${shortLines}): Platforms, Fare${place ? ' & Nearby Places' : ' & Routes'}`;
  // Lead with the facts people search for: which platform goes where, then one real trip.
  const dirs = serviceRows(st).slice(0, 4).map(r => {
    const where = r.circular ? `next stop ${r.next.name}` : `towards ${r.towards.join(' / ') || r.next.name}`;
    return r.platform ? `Platform ${String(r.platform).replace('/', ' or ')} ${where}` : `${LINES[r.line].name.replace(/ \(.*\)$/, '')} ${where}`;
  });
  // One real trip with time and fare: Rajiv Chowk for Delhi, Noida City Centre for Aqua Line stations.
  const hubId = st.lines.every(l => l === 'aqua') ? 'noida-city-centre' : 'rajiv-chowk';
  const trip = hubTrips(st, HUBS.length).find(t => t.to.id === hubId) || hubTrips(st, 1)[0];
  const tripText = trip ? ` To ${trip.to.name}: ${trip.minutes} min, ${trip.fare}.` : '';
  const placeText = place ? ` Nearest metro for ${place.name}.` : '';
  const description = `${st.name} (${st.hindi}) is on the ${lines}${st.lines.length > 1 ? ' (interchange)' : ''}.${tripText}${placeText} ${dirs.join('; ')}.`;
  return { title, description, alternates: { canonical: `${SITE_URL}/station/${st.id}` }, openGraph: { title, description, url: `${SITE_URL}/station/${st.id}`, images: ['/og-image.png'] } };
}

export default function StationPage({ params }) {
  const r = resolve(params.id);
  if (!r) notFound();
  if (!r.canonical) permanentRedirect(`/station/${r.station.id}`);
  const st = r.station;
  const rows = serviceRows(st);
  const walk = WALKWAY_INDEX[st.id] || [];
  const popular = POPULAR_STATION_IDS.filter(id => id !== st.id).slice(0, 16);
  const allRoutes = allRoutesAZ(st.id);
  const trips = hubTrips(st);
  const near = nearbyStations(st);
  const faq = faqs(st, rows, trips, near);
  const places = PLACES.map(p => ({ place: p, at: p.stations.find(s => s.id === st.id) })).filter(x => x.at);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TrainStation',
        name: `${st.name} Metro Station`,
        alternateName: [st.hindi, ...st.aliases].filter(Boolean),
        url: `${SITE_URL}/station/${st.id}`,
        ...(st.lat != null ? { geo: { '@type': 'GeoCoordinates', latitude: st.lat, longitude: st.lng } } : {}),
        address: { '@type': 'PostalAddress', addressRegion: 'Delhi NCR', addressCountry: 'IN' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Stations', item: `${SITE_URL}/stations` },
          { '@type': 'ListItem', position: 3, name: st.name, item: `${SITE_URL}/station/${st.id}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/stations" className="hover:underline">Stations</Link> / <span className="text-slate-700">{st.name}</span>
        </nav>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">{st.name} Metro Station</h1>
        <p className="mt-1 text-lg text-slate-500">{st.hindi} मेट्रो स्टेशन</p>
        {st.aliases.length > 0 && <p className="mt-1 text-sm text-slate-500">Also known as / formerly: {st.aliases.join(', ')}</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          {st.lines.map(l => (
            <Link key={l} href={`/blogs/${LINE_GUIDE_SLUG[l]}`} title={`${LINES[l].name}: all stations and timings`} className="rounded-full px-3 py-1 text-sm font-bold hover:opacity-90" style={{ backgroundColor: LINES[l].color, color: LINES[l].text }}>{LINES[l].name}</Link>
          ))}
          {st.lines.length > 1 && <span className="rounded-full bg-slate-900 px-3 py-1 text-sm font-bold text-white">Interchange station</span>}
        </div>
        <div className="mt-4"><NewYearNotice stationIds={[st.id]} /></div>
        <p className="mt-5 text-base leading-relaxed text-slate-700">{summary(st, rows)}</p>

        <section className="mt-8">
          <h2 className="mb-3 text-2xl font-bold text-slate-900">Platforms and directions</h2>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr><th className="px-4 py-3">Line</th><th className="px-4 py-3">Direction</th><th className="px-4 py-3">Next station</th><th className="px-4 py-3">Platform</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map(row => (
                  <tr key={row.key}>
                    <td className="px-4 py-3"><span className="inline-block h-3 w-3 rounded-full align-middle" style={{ backgroundColor: LINES[row.line].color }} /> <span className="ml-1 font-medium">{LINES[row.line].name}</span></td>
                    <td className="px-4 py-3">{row.circular ? (row.line === 'pink' ? `"${row.dir}" Circular (${row.dir === '+' ? 'clockwise' : 'anticlockwise'})` : 'Loop') : `Towards ${row.towards.join(' / ')}`}</td>
                    <td className="px-4 py-3"><Link href={`/station/${row.next.id}`} className="text-blue-700 hover:underline">{row.next.name}</Link></td>
                    <td className="px-4 py-3 font-semibold">{row.platform ? row.platform.replace('/', ' or ') : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-slate-500">Platform numbers follow published station layouts; “—” means not yet verified, so follow the signboards for your direction.</p>
          {walk.map(w => (
            <p key={w.to} className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Walkway to <Link href={`/station/${w.to}`} className="font-semibold underline">{STATIONS[w.to].name}</Link> (about {w.minutes} min). {w.note}
            </p>
          ))}
        </section>

        {trips.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-2xl font-bold text-slate-900">Time and fare from {st.name}</h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr><th className="px-4 py-3">To</th><th className="px-4 py-3">Time</th><th className="px-4 py-3">Changes</th><th className="px-4 py-3">Token fare</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {trips.map(t => (
                    <tr key={t.to.id}>
                      <td className="px-4 py-3"><Link href={`/route/${routeSlug(st.id, t.to.id)}`} className="font-medium text-blue-700 hover:underline">{t.to.name}</Link></td>
                      <td className="px-4 py-3 whitespace-nowrap">{t.minutes} min</td>
                      <td className="px-4 py-3">{t.changes === 0 ? 'None' : t.changes}</td>
                      <td className="px-4 py-3 font-semibold">{t.fare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">Weekday token fare for the fastest route. Tap a station for the platform and every stop.</p>
          </section>
        )}

        {near.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-xl font-bold text-slate-900">Metro stations near {st.name}</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {near.map(n => (
                <li key={n.station.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
                  <span>
                    <Link href={`/station/${n.station.id}`} className="font-medium text-blue-700 hover:underline">{n.station.name}</Link>
                    <span className="ml-2 inline-flex gap-1 align-middle">{n.station.lines.map(l => <span key={l} className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: LINES[l].color }} title={LINES[l].name} />)}</span>
                  </span>
                  <span className="text-slate-500">{n.km.toFixed(1)} km</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-slate-500">Straight-line distance; walking distance is longer.</p>
          </section>
        )}

        {places.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-3 text-xl font-bold text-slate-900">Places to visit near {st.name}</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {places.map(({ place, at }) => (
                <li key={place.slug}>
                  <Link href={`/places/${place.slug}`} className="flex flex-col rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm hover:border-emerald-300">
                    <span className="font-medium text-slate-900">{place.name}</span>
                    <span className="text-slate-500">{accessText(at.km)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-bold text-slate-900">Plan a trip from {st.name}</h2>
          <JourneyPlanner heading={null} initialFrom={st.id} compact />
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold text-slate-900">Popular routes from {st.name}</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {popular.map(id => (
              <li key={id}><Link href={`/route/${routeSlug(st.id, id)}`} className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700 hover:bg-slate-50">{st.name} to {STATIONS[id].name}</Link></li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold text-slate-900">Routes from {st.name} to every station</h2>
          {/* Links to all other stations, A–Z, so every route page can be reached (and crawled) from here. Plain <a> keeps the payload small. */}
          <details className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <summary className="cursor-pointer font-semibold text-blue-700">Show all {allRoutes.reduce((n, g) => n + g.ids.length, 0)} routes from {st.name} (A–Z)</summary>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
              {allRoutes.map(g => (
                <p key={g.letter}>
                  <span className="mr-2 font-bold text-slate-900">{g.letter}</span>
                  {g.ids.map((id, i) => (
                    <React.Fragment key={id}>
                      {i > 0 && ' · '}
                      <a href={`/route/${routeSlug(st.id, id)}`} className="hover:text-blue-700 hover:underline">{STATIONS[id].name}</a>
                    </React.Fragment>
                  ))}
                </p>
              ))}
            </div>
          </details>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold text-slate-900">{st.name} metro station: FAQ</h2>
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
            {faq.map(f => (
              <details key={f.q} className="group px-4 py-3">
                <summary className="cursor-pointer list-none font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
