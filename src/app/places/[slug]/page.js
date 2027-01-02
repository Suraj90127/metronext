import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, MapPin } from 'lucide-react';
import BlogBody from '../../../components/blog/BlogBody';
import JourneyPlanner from '../../../components/journey/JourneyPlanner';
import { LINES } from '../../../lib/metro/network';
import { PLACES, PLACE_BY_SLUG, PLACE_CATEGORIES, accessText, linesLabel, nearbyPlaces } from '../../../lib/places';
import { SITE_URL, planReference } from '../../../lib/seo';
import { fareText } from '../../../lib/shareRoute';

// These three keep their older hand-written guides (static folders next to this route).
const LEGACY = new Set(['india-gate', 'qutub-minar', 'red-fort-delhi']);
const HUBS = ['new-delhi', 'igi-airport-t3', 'rajiv-chowk', 'kashmere-gate', 'anand-vihar', 'noida-city-centre', 'millennium-city-centre-gurugram'];

export const dynamicParams = false;

export function generateStaticParams() {
  return PLACES.filter(p => !LEGACY.has(p.slug)).map(p => ({ slug: p.slug }));
}

const short = p => p.name.replace(/ \(.*\)$/, '');
const plain = s => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
const distance = s => (s.km == null ? 'next to the station' : `≈ ${s.km.toFixed(1)} km`);

function trips(place) {
  const target = place.stations[0].id;
  return HUBS.filter(h => h !== target).map(h => [h, target]).slice(0, 6);
}

function summaryTrip(place) {
  const from = place.stations[0].id === 'new-delhi' ? 'rajiv-chowk' : 'new-delhi';
  const r = planReference(from, place.stations[0].id);
  if (!r.ok) return null;
  const route = r.routes[0];
  const lines = [...new Set(route.legs.filter(l => l.type === 'ride').map(l => l.lineName.replace(/ \(.*\)$/, '')))];
  return { from: r.from.name, minutes: route.totalMinutes, changes: route.interchanges, lines, fare: fareText(route.fare) };
}

function content(place) {
  const best = place.stations[0];
  const name = short(place);
  const t = summaryTrip(place);
  const body = [
    { p: `${place.blurb} The nearest metro station is [${best.station.name}](/station/${best.id}) on the ${linesLabel(best.station)}, ${accessText(best.km)}.` },
    { note: `**Quick answer:** Get off at **${best.station.name}** (${linesLabel(best.station)}).${place.stations[1] ? ` ${place.stations[1].station.name} is the next closest.` : ''}${place.closed ? ` ${name} is closed on ${place.closed}.` : ''}` },
    { h2: `Nearest metro stations to ${name}` },
    { table: { head: ['Station', 'Distance'], rows: place.stations.map(s => [`[${s.station.name}](/station/${s.id}) (${linesLabel(s.station).replace(/ \(.*?\)/g, '')})`, `${distance(s)}, ${accessText(s.km)}`]) } },
    { p: 'Distances are in a straight line from the landmark; walking is a little longer. Inside the station, follow the exit signs for the place you want.' },
    { h2: `How to reach ${name} by metro` },
    { routes: trips(place) },
    { h2: 'Tips for your visit' },
    { ul: [
      ...(place.closed ? [`${name} is closed on ${place.closed}. Check opening hours and any entry ticket on the official site before you go.`] : ['Check opening hours and any entry ticket on the official site before you go.']),
      'Weekends and holidays are the busiest days; weekday mornings are calmer.',
      'Use a smart card or a QR ticket on your phone to skip the ticket queue, and save 10–20% on Delhi Metro fares.',
      `Plan your way back before you leave: last trains leave the terminal stations at about 11:30 PM (see [first and last train](/blogs/delhi-metro-timings-first-last-train)).`,
    ] },
  ];
  const faq = [
    { q: `Which metro station is nearest to ${name}?`, a: `${best.station.name} on the ${linesLabel(best.station)}${best.km != null ? `, about ${best.km.toFixed(1)} km away (${accessText(best.km)})` : ''}.${place.stations[1] ? ` ${place.stations[1].station.name} is also close.` : ''}` },
    ...(t ? [{ q: `How do I reach ${name} from ${t.from} by metro?`, a: `Take the ${t.lines.join(' and then the ')} to ${best.station.name}: about ${t.minutes} minutes with ${t.changes === 0 ? 'no change' : `${t.changes} change${t.changes > 1 ? 's' : ''}`}, token fare ${t.fare}. The route finder shows the platform for each step.` }] : []),
    ...(place.closed ? [{ q: `Is ${name} open on ${place.closed.split(' ')[0]}?`, a: `No, ${name} is closed on ${place.closed}. It is open on the other days of the week.` }] : []),
    { q: `${name} ke liye kaun sa metro station hai?`, a: `${name} ke liye sabse paas ${best.station.name} metro station hai (${linesLabel(best.station)}).${best.km != null ? ` Doori lagbhag ${best.km.toFixed(1)} km hai.` : ''}` },
  ];
  return { body, faq };
}

export function generateMetadata({ params }) {
  const place = PLACE_BY_SLUG[params.slug];
  if (!place) return {};
  const best = place.stations[0];
  // Put the answer in the title: the searches are "<place> nearest metro (station)".
  const dist = best.km == null ? '' : best.km < 1 ? ` (${Math.round(best.km * 20) * 50} m)` : ` (${best.km.toFixed(1)} km)`;
  const head = `${short(place)} Nearest Metro Station: ${best.station.name}`;
  const title = head.length + dist.length <= 72 ? head + dist : head;
  const description = `Nearest metro to ${short(place)} is ${best.station.name} (${linesLabel(best.station).replace(/ \(.*?\)/g, '')}), ${accessText(best.km)}. Routes, time and fare from New Delhi station, the airport, Noida and Gurugram.`;
  const url = `${SITE_URL}/places/${place.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, images: [`/og-image.png?title=${encodeURIComponent(`${short(place)} by metro`)}&tag=${encodeURIComponent(`Nearest: ${best.station.name}`)}`] } };
}

export default function PlacePage({ params }) {
  const place = PLACE_BY_SLUG[params.slug];
  if (!place || LEGACY.has(place.slug)) notFound();
  const { body, faq } = content(place);
  const best = place.stations[0];
  const near = nearbyPlaces(place);
  const url = `${SITE_URL}/places/${place.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction',
        name: place.name,
        alternateName: place.hindi,
        description: place.blurb,
        url,
        address: { '@type': 'PostalAddress', addressLocality: place.area, addressCountry: 'IN' },
        ...(place.lat != null ? { geo: { '@type': 'GeoCoordinates', latitude: place.lat, longitude: place.lng } } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Places', item: `${SITE_URL}/places` },
          { '@type': 'ListItem', position: 3, name: place.name, item: url },
        ],
      },
      { '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })) },
    ],
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-slate-100 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto max-w-3xl px-4 pb-8 pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-800">Home</Link><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/places" className="hover:text-slate-800">Places</Link><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-slate-700">{short(place)}</span>
          </nav>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-emerald-700">{PLACE_CATEGORIES[place.category]} · {place.area}</p>
          <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">{short(place)}: Nearest Metro Station & How to Reach</h1>
          <p className="mt-1 text-lg text-slate-500">{place.hindi}</p>
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div>
              <p className="text-sm text-slate-500">Nearest metro station</p>
              <p className="text-lg font-bold text-slate-900">
                <Link href={`/station/${best.id}`} className="hover:underline">{best.station.name}</Link>
                <span className="ml-2 inline-flex gap-1 align-middle">{best.station.lines.map(l => <span key={l} className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: LINES[l].color }} title={LINES[l].name} />)}</span>
              </p>
              <p className="text-sm text-slate-600">{linesLabel(best.station)} · {accessText(best.km)}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto max-w-3xl px-4 py-6 md:py-10">
        <section className="mb-10 rounded-3xl bg-slate-50 p-3 sm:p-5">
          <h2 className="mb-3 px-1 text-xl font-bold text-slate-900">Your route to {short(place)}</h2>
          <JourneyPlanner heading={null} initialTo={best.id} compact />
        </section>

        <article>
          <BlogBody blocks={body} />

          {near.length > 0 && (
            <section className="mt-10">
              <h2 className="mb-3 text-xl font-bold text-slate-900">Also nearby</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {near.map(n => (
                  <li key={n.place.slug}>
                    <Link href={`/places/${n.place.slug}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm hover:border-emerald-300">
                      <span className="font-medium text-slate-900">{short(n.place)}</span>
                      <span className="text-slate-500">{n.km ? `${n.km.toFixed(1)} km` : 'same station'}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-12">
            <h2 id="faq" className="mb-4 text-xl font-bold text-slate-900 sm:text-2xl">Frequently asked questions</h2>
            <div className="space-y-3">
              {faq.map(f => (
                <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-4 open:bg-slate-50">
                  <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-3">{f.q}<ChevronRight className="mt-1 h-4 w-4 shrink-0 transition-transform group-open:rotate-90" aria-hidden="true" /></span>
                  </summary>
                  <p className="mt-2 text-slate-700">{plain(f.a)}</p>
                </details>
              ))}
            </div>
          </section>
        </article>

        <p className="mt-10 text-sm text-slate-600">
          <Link href="/places" className="font-semibold text-blue-700 hover:underline">All places by metro →</Link>
        </p>
      </div>
    </div>
  );
}
