import React from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { LINES, SERVICES, STATIONS, STATION_LIST, WALKWAY_INDEX, getStation, serviceTerminal } from '../../../lib/metro/network';
import { SITE_URL, POPULAR_STATION_IDS, routeSlug } from '../../../lib/seo';
import JourneyPlanner from '../../../components/journey/JourneyPlanner';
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

export function generateMetadata({ params }) {
  const r = resolve(params.id);
  if (!r) return { title: 'Station not found', robots: { index: false } };
  const st = r.station;
  const lines = st.lines.map(l => LINES[l].name).join(', ');
  const shortLines = st.lines.map(l => LINES[l].name.replace(/ \(.*\)$/, '')).join(', ');
  const title = `${st.name} Metro Station (${shortLines}): Platform, Next Station & Routes`;
  // Lead with the facts people search for: which platform goes where.
  const dirs = serviceRows(st).slice(0, 4).map(r => {
    const where = r.circular ? `next stop ${r.next.name}` : `towards ${r.towards.join(' / ') || r.next.name}`;
    return r.platform ? `Platform ${String(r.platform).replace('/', ' or ')} ${where}` : `${LINES[r.line].name.replace(/ \(.*\)$/, '')} ${where}`;
  });
  const description = `${st.name} (${st.hindi}) is on the ${lines}${st.lines.length > 1 ? ' (interchange)' : ''}. ${dirs.join('; ')}. Next stations, routes and fare from here.`;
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
      </div>
    </div>
  );
}
