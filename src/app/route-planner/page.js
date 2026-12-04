import React from 'react';
import Link from 'next/link';
import JourneyPlanner from '../../components/journey/JourneyPlanner';
import { SITE_URL, describeRoute, planReference, routeSlug } from '../../lib/seo';
import { STATIONS, LINES } from '../../lib/metro/network';

export const metadata = {
  title: 'Delhi Metro Route Planner 2026 – Route, Platform, Interchange & Fare',
  description:
    'Find the Delhi Metro route between any two stations with the exact line, direction, platform number, interchange stations, number of stops, travel time and 2026 fare. Includes the new Pink Line ring, Magenta Line extension and renamed stations.',
  alternates: { canonical: `${SITE_URL}/route-planner` },
  openGraph: {
    title: 'Delhi Metro Route Planner 2026 – Route, Platform & Fare',
    description: 'Line, direction, platform, interchanges, stops, time and fare between any two Delhi Metro stations.',
    url: `${SITE_URL}/route-planner`,
    type: 'website',
    images: ['/og-image.png'],
  },
};

const EXAMPLES = [
  ['rajiv-chowk', 'millennium-city-centre-gurugram'],
  ['kashmere-gate', 'botanical-garden'],
  ['new-delhi', 'igi-airport-t3'],
  ['dwarka-sector-21', 'noida-city-centre'],
  ['majlis-park', 'maujpur-babarpur'],
  ['hauz-khas', 'kalkaji-mandir'],
  ['anand-vihar', 'rajiv-chowk'],
  ['noida-city-centre', 'pari-chowk'],
];

export default function Page() {
  const examples = EXAMPLES.map(([a, b]) => ({ a, b, result: planReference(a, b) })).filter(x => x.result.ok);
  const faq = examples.slice(0, 5).map(({ result }) => ({
    q: `What is the metro route from ${result.from.name} to ${result.to.name}?`,
    a: describeRoute(result),
  }));
  faq.push(
    {
      q: 'What is the Delhi Metro fare in 2026?',
      a: 'Since 25 August 2025 Delhi Metro token fares are ₹11 (up to 2 km), ₹21 (2–5 km), ₹32 (5–12 km), ₹43 (12–21 km), ₹54 (21–32 km) and ₹64 (above 32 km). On Sundays and on 26 January, 15 August and 2 October every journey above 2 km is one slab cheaper. Smart cards and NCMC cards get 10% off, and 20% off before 8 AM, between 12 noon and 5 PM and after 9 PM.',
    },
    {
      q: 'Is the Pink Line a ring now?',
      a: 'Yes. With the Majlis Park–Maujpur-Babarpur section that opened on 8 March 2026, the Pink Line runs as a full ring. The Maujpur-Babarpur–Shiv Vihar stretch runs as a separate shuttle, so change trains at Maujpur-Babarpur for Gokulpuri, Johri Enclave and Shiv Vihar.',
    },
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Route Planner', item: `${SITE_URL}/route-planner` },
        ],
      },
      {
        '@type': 'WebApplication',
        name: 'Delhi Metro Route Planner',
        url: `${SITE_URL}/route-planner`,
        applicationCategory: 'TravelApplication',
        operatingSystem: 'Web',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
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
          <Link href="/" className="hover:underline">Home</Link> / <span className="text-slate-700">Route Planner</span>
        </nav>
        <h1 className="mb-2 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">Delhi Metro Route Planner</h1>
        <p className="mb-6 max-w-2xl text-slate-600">
          Enter your pickup and drop station. You get the line to take, the direction and platform to board from, where to change trains, every stop on the way, travel time and fare — for the network as it runs today.
        </p>
        <JourneyPlanner heading={null} />

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-slate-900">Popular routes</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {examples.map(({ a, b, result }) => {
              const r = result.routes[0];
              return (
                <li key={`${a}-${b}`}>
                  <Link href={`/route/${routeSlug(a, b)}`} className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-blue-300 hover:shadow">
                    <span className="block font-semibold text-slate-900">{STATIONS[a].name} → {STATIONS[b].name}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
                      {r.legs.filter(l => l.type === 'ride').map((l, i) => (
                        <span key={i} className="inline-block h-2.5 w-6 rounded-full" style={{ backgroundColor: LINES[l.line].color }} title={l.lineName} />
                      ))}
                      <span>{r.totalMinutes} min · {r.interchanges} {r.interchanges === 1 ? 'change' : 'changes'}{r.fare.token ? ` · ₹${r.fare.token}` : ''}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-bold text-slate-900">Frequently asked questions</h2>
          <div className="space-y-3">
            {faq.map(f => (
              <details key={f.q} className="rounded-2xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-slate-700">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
