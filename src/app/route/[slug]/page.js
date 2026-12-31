import React from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import JourneyPlanner from '../../../components/journey/JourneyPlanner';
import NewYearNotice from '../../../components/NewYearNotice';
import { SITE_URL, describeRoute, routeMetaTitle, routeMetaDescription, parseRouteSlug, planReference, popularPairs, routeSlug, POPULAR_STATION_IDS } from '../../../lib/seo';
import { STATIONS, getStation } from '../../../lib/metro/network';
import { rupees } from '../../../lib/metro/fare';
import { fareText } from '../../../lib/shareRoute';

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  // Pre-render the busiest pairs; every other pair renders on first request and is cached.
  return popularPairs(400).map(([a, b]) => ({ slug: routeSlug(a, b) }));
}

function resolve(slug) {
  const parsed = parseRouteSlug(slug);
  if (parsed) return { ...parsed, canonical: true };
  // Accept old names or loose spellings, e.g. /route/huda-city-centre-to-pitampura
  const parts = String(slug).split('-to-');
  if (parts.length !== 2) return null;
  const from = getStation(parts[0].replace(/-/g, ' ')), to = getStation(parts[1].replace(/-/g, ' '));
  if (!from || !to || from.id === to.id) return null;
  return { from, to, canonical: false };
}

export function generateMetadata({ params }) {
  const r = resolve(params.slug);
  if (!r) return { title: 'Route not found', robots: { index: false } };
  const res = planReference(r.from.id, r.to.id);
  const route = res.routes[0];
  const title = routeMetaTitle(res, route);
  const description = routeMetaDescription(res, route);
  const url = `${SITE_URL}/route/${routeSlug(r.from.id, r.to.id)}`;
  const tag = `${route.totalMinutes} min · ${route.interchanges ? `${route.interchanges} ${route.interchanges === 1 ? 'change' : 'changes'}` : 'no change'}${route.fare.token ? ` · Rs ${route.fare.token}` : ''}`; // OG font has no ₹ glyph
  const image = `/og-image.png?title=${encodeURIComponent(`${r.from.name} → ${r.to.name}`)}&tag=${encodeURIComponent(tag)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'article', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default function RoutePage({ params }) {
  const r = resolve(params.slug);
  if (!r) notFound();
  if (!r.canonical) permanentRedirect(`/route/${routeSlug(r.from.id, r.to.id)}`);
  const result = planReference(r.from.id, r.to.id);
  if (!result.ok) notFound();
  const route = result.routes[0];
  const url = `${SITE_URL}/route/${routeSlug(r.from.id, r.to.id)}`;
  const summary = describeRoute(result);
  const reverse = `/route/${routeSlug(r.to.id, r.from.id)}`;
  const more = POPULAR_STATION_IDS.filter(id => id !== r.from.id && id !== r.to.id).slice(0, 10);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Route Planner', item: `${SITE_URL}/route-planner` },
          { '@type': 'ListItem', position: 3, name: `${r.from.name} to ${r.to.name}`, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          { '@type': 'Question', name: `How do I go from ${r.from.name} to ${r.to.name} by metro?`, acceptedAnswer: { '@type': 'Answer', text: summary } },
          { '@type': 'Question', name: `What is the metro fare from ${r.from.name} to ${r.to.name}?`, acceptedAnswer: { '@type': 'Answer', text: route.fare.token ? `About ₹${route.fare.token} by token on weekdays and Saturdays (₹${rupees(route.fare.smartCard)} or less with a smart card). Sunday and national-holiday fares are one slab lower.${route.fare.complete ? (route.fare.tickets > 1 ? ` You need ${route.fare.tickets} tickets: ${route.fare.parts.map(p => `${p.label} ₹${p.token}`).join(' and ')}.` : '') : ' Part of this journey needs a separate ticket.'}` : 'This journey needs a separate ticket; check the fare at the station.' } },
          { '@type': 'Question', name: `How long does the metro take from ${r.from.name} to ${r.to.name}?`, acceptedAnswer: { '@type': 'Answer', text: `About ${route.totalMinutes} minutes including typical waiting${route.interchanges ? ' and interchange walking' : ''}, over ${route.stationsCount} stations (${route.km} km).` } },
        ],
      },
    ],
  };

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
          <Link href="/" className="hover:underline">Home</Link> / <Link href="/route-planner" className="hover:underline">Route Planner</Link> / <span className="text-slate-700">{r.from.name} to {r.to.name}</span>
        </nav>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">{r.from.name} to {r.to.name} Metro Route</h1>
        <p className="mt-1 text-slate-500">{r.from.hindi} से {r.to.hindi} मेट्रो रूट</p>
        {[r.from, r.to].some(s => s.aliases?.length) && (
          <p className="mt-1 text-sm text-slate-500">
            {/* Other spellings and old names people search with, e.g. Sikandarpur for Sikanderpur. */}
            {[r.from, r.to].filter(s => s.aliases?.length).map(s => `${s.name} is also written ${s.aliases.join(' / ')}`).join('. ')}.
          </p>
        )}
        <NewYearNotice stationIds={[r.from.id, r.to.id]} />
        {/* Quick answer first, then the planner, so on a phone "Find route" is on the first screen. The long description follows below. */}
        <ul className="mb-5 mt-3 flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
          <li className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">⏱ ~{route.totalMinutes} min</li>
          <li className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">{route.interchanges === 0 ? 'No change' : `${route.interchanges} change${route.interchanges > 1 ? 's' : ''}`}</li>
          <li className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">{route.stationsCount} stations</li>
          <li className="rounded-full bg-white px-3 py-1 shadow-sm ring-1 ring-slate-200">🎫 {fareText(route.fare)}</li>
        </ul>
        <JourneyPlanner heading="Check for your travel time" initialFrom={r.from.id} initialTo={r.to.id} initialResult={result} />

        <section className="mt-10">
          <h2 className="mb-2 text-xl font-bold text-slate-900">{r.from.name} to {r.to.name} by metro: route in short</h2>
          <p className="max-w-3xl text-slate-700">{summary}</p>
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="mb-2 font-bold text-slate-900">Stations on this route</h2>
            <p className="text-sm text-slate-600">
              <Link href={`/station/${r.from.id}`} className="text-blue-700 hover:underline">{r.from.name} station guide</Link>
              {' · '}
              <Link href={`/station/${r.to.id}`} className="text-blue-700 hover:underline">{r.to.name} station guide</Link>
              {' · '}
              <Link href={reverse} className="text-blue-700 hover:underline">Return route: {r.to.name} to {r.from.name}</Link>
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="mb-2 font-bold text-slate-900">More routes from {r.from.name}</h2>
            <ul className="flex flex-wrap gap-2 text-sm">
              {more.map(id => (
                <li key={id}><Link href={`/route/${routeSlug(r.from.id, id)}`} className="inline-block rounded-full border border-slate-200 px-3 py-1 text-slate-700 hover:bg-slate-50">{STATIONS[id].name}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
