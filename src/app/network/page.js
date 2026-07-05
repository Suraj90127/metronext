// app/network/page.jsx (Server Component - NO "use client")
import NetworkClient from './NetworkClient';

export const metadata = {
  title: 'Delhi Metro Network | All 12 Lines, 252 Stations, Route Planner | DMRC Guide 2025',
  description: 'Complete Delhi Metro guide with all 12 lines, 252 stations, route planner, metro map, timings, fares, interchange stations, real-time updates. Plan your journey across Delhi NCR.',
  keywords: 'Delhi Metro, Delhi Metro lines, Delhi Metro stations, Delhi Metro map, Delhi Metro route, Delhi Metro timings, Delhi Metro fare, DMRC, Metro Delhi, Delhi Metro network',
  openGraph: {
    title: 'Delhi Metro Network - Complete Guide to All Lines & Stations',
    description: 'Explore Delhi Metro with interactive map, all 12 lines, 252 stations, route planner, timings, fares and real-time updates.',
    url: 'https://mydelhimetro.in/network',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://mydelhimetro.in/delhi-metro-og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Network - All Lines & Stations Map',
    description: 'Complete Delhi Metro guide with interactive map, route planner and real-time information.',
    images: ['https://mydelhimetro.in/delhi-metro-twitter-card.jpg'],
    site: '@DelhiMetro',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/network',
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
  return <NetworkClient />;
}