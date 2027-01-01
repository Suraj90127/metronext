import React from 'react';
import Link from 'next/link';
import { Phone } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Plan your trip',
    links: [
      ['/route-planner', 'Route finder'],
      ['/delhi-metro-fare', 'Fare calculator'],
      ['/delhi-metro-map', 'Metro map'],
      ['/stations', 'All stations'],
      ['/smart-card', 'Smart card'],
    ],
  },
  {
    title: 'Metro lines',
    links: [
      ['/blogs/red-line-delhi-metro', 'Red Line'],
      ['/blogs/yellow-line-delhi-metro', 'Yellow Line'],
      ['/blogs/blue-line-delhi-metro', 'Blue Line'],
      ['/blogs/violet-line-delhi-metro', 'Violet Line'],
      ['/blogs/pink-line-delhi-metro', 'Pink Line'],
      ['/blogs/magenta-line-delhi-metro', 'Magenta Line'],
      ['/blogs/airport-express-line-delhi-metro', 'Airport Express'],
    ],
  },
  {
    title: 'Guides',
    links: [
      ['/blogs/delhi-metro-fare-chart-2026', 'Fare chart 2026'],
      ['/blogs/delhi-metro-timings-first-last-train', 'Metro timings'],
      ['/blogs/delhi-metro-interchange-stations-list', 'Interchange stations'],
      ['/places', 'Places to visit by metro'],
      ['/blogs/tourist-places-in-delhi-by-metro', 'Delhi by metro'],
      ['/blogs', 'All guides'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            <p className="text-xl font-bold text-white">MyDelhi Metro</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Find the shortest Delhi Metro route with the right platform, every interchange and the fare. An independent travel guide, not affiliated with DMRC.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>DMRC helpline: <a href="tel:155370" className="font-semibold text-white hover:underline">155370</a></span>
            </p>
          </div>
          {COLUMNS.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <p className="mb-3 font-semibold text-white">{col.title}</p>
              <ul className="space-y-2 text-sm">
                {col.links.map(([href, label]) => (
                  <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>&copy; {2026} MyDelhi Metro</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms</Link>
            <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
            <a href="/sitemap.xml" className="hover:text-white">Sitemap</a>
            <a href="mailto:contact@mydelhimetro.in" className="hover:text-white">contact@mydelhimetro.in</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
