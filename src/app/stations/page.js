// app/stations/page.jsx
// ✅ Server Component - NO "use client"
import Link from 'next/link';
import StationsClient from './StationsClient';
import { LINES, lineStations } from '../../lib/metro/network';

export const metadata = {
  title: 'Delhi Metro Stations | All 300+ Stations, Lines, Routes & Interchanges | DMRC Guide',
  description: 'Complete list of all 300+ Delhi Metro stations with lines, routes, interchanges, zones, and real-time information. Find stations by line, zone, or search across Delhi NCR metro network.',
  keywords: 'Delhi Metro stations, DMRC stations, Delhi metro station list, metro stations Delhi NCR, Rajiv Chowk station, Kashmere Gate station, New Delhi metro station, Central Secretariat station, Delhi metro lines, metro interchanges Delhi',
  openGraph: {
    title: 'Delhi Metro Stations - Complete List of 300+ Stations | DMRC Network',
    description: 'Discover all Delhi Metro stations with line information, interchange details, zones, and real-time data. Find stations across Red, Yellow, Blue, Green, Violet, Pink, Magenta, Orange, Grey, Aqua, Rapid lines.',
    url: 'https://metronext.in/stations',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://metronext.in/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Delhi Metro Stations Map',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Stations - 303 Stations Across 12 Lines',
    description: 'Complete guide to Delhi Metro stations with line information, interchanges, zones, and real-time data.',
    images: ['https://metronext.in/og-image.png'],
    site: '@DelhiMetroGuide',
  },
  alternates: {
    canonical: 'https://metronext.in/stations',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function Page() {
  return (
    <>
      <StationsClient />
      <section className="container mx-auto max-w-6xl px-4 py-12" aria-labelledby="all-stations">
        <h2 id="all-stations" className="mb-2 text-3xl font-bold text-slate-900">All Delhi Metro stations by line</h2>
        <p className="mb-6 text-slate-600">Stations in running order, updated for the December 2026 network (Pink Line ring, Magenta Line extension and 2026 renamings). Open a station for its platforms, directions and routes.</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(LINES).map(([key, line]) => (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-900">
                <span className="inline-block h-3 w-8 rounded-full" style={{ backgroundColor: line.color }} />
                {line.name}
              </h3>
              <ol className="space-y-1 text-sm">
                {lineStations(key).map(st => (
                  <li key={st.id}>
                    <Link href={`/station/${st.id}`} className="text-slate-700 hover:text-blue-700 hover:underline">{st.name}</Link>
                    {st.lines.length > 1 && <span className="ml-1 text-xs text-slate-400">(interchange)</span>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}