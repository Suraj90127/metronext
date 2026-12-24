import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import JourneyPlanner from '../../components/journey/JourneyPlanner';
import { LINES } from '../../lib/metro/network';
import { PLACES, PLACE_AREAS, PLACE_CATEGORIES, accessText } from '../../lib/places';
import { SITE_URL } from '../../lib/seo';

const TITLE = `Delhi & Noida Tourist Places by Metro: Nearest Station for ${PLACES.length} Places`;
const DESCRIPTION = 'Nearest metro station for India Gate, Red Fort, Qutub Minar, Lotus Temple, Akshardham, markets, malls and venues in Delhi, Noida and Gurugram, with routes from anywhere.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/places` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/places`, images: ['/og-image.png?title=Places%20by%20metro&tag=Nearest%20station%20for%20every%20sight'] },
};

const short = p => p.name.replace(/ \(.*\)$/, '');

export default function PlacesIndex() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: TITLE,
    itemListElement: PLACES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE_URL}/places/${p.slug}` })),
  };
  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-slate-100 bg-gradient-to-b from-emerald-50 to-white">
        <div className="container mx-auto max-w-5xl px-4 pb-8 pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-800">Home</Link><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /><span className="text-slate-700">Places</span>
          </nav>
          <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">Places to visit in Delhi & Noida by metro</h1>
          <p className="mt-3 max-w-3xl text-base text-slate-600 sm:text-lg">Pick a place to see its nearest metro station, how far it is and the route from wherever you are. You can also type a place name, like “India Gate” or “Mall of India”, straight into the route finder.</p>
        </div>
      </header>

      <div className="container mx-auto max-w-5xl px-4 py-6 md:py-10">
        <section className="mb-10 rounded-3xl bg-slate-50 p-3 sm:p-5">
          <h2 className="mb-3 px-1 text-xl font-bold text-slate-900">Plan your trip</h2>
          <JourneyPlanner heading={null} compact />
        </section>

        {PLACE_AREAS.map(area => {
          const list = PLACES.filter(p => p.area === area);
          if (!list.length) return null;
          return (
            <section key={area} className="mb-10">
              <h2 className="mb-4 text-2xl font-bold text-slate-900">{area}</h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {list.map(p => {
                  const best = p.stations[0];
                  return (
                    <li key={p.slug}>
                      <Link href={`/places/${p.slug}`} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow">
                        <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{PLACE_CATEGORIES[p.category]}</span>
                        <span className="mt-1 font-semibold text-slate-900">{short(p)}</span>
                        <span className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                          {best.station.lines.map(l => <span key={l} className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: LINES[l].color }} title={LINES[l].name} />)}
                          <span>{best.station.name}</span>
                        </span>
                        <span className="mt-0.5 text-xs text-slate-500">{accessText(best.km)}{p.closed ? ` · closed ${p.closed}` : ''}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        <p className="text-sm text-slate-600">
          More ideas: <Link href="/blogs/tourist-places-in-delhi-by-metro" className="font-semibold text-blue-700 hover:underline">Delhi sightseeing by metro</Link> ·{' '}
          <Link href="/blogs/sarojini-nagar-lajpat-nagar-ina-market-by-metro" className="font-semibold text-blue-700 hover:underline">Shopping trail on the Pink Line</Link>
        </p>
      </div>
    </div>
  );
}
