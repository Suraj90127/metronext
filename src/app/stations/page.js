// app/stations/page.jsx
// ✅ Server Component - NO "use client"
import StationsClient from './StationsClient';

export const metadata = {
  title: 'Delhi Metro Stations | All 289 Stations, Lines, Routes & Interchanges | DMRC Guide',
  description: 'Complete list of all 289 Delhi Metro stations with lines, routes, interchanges, zones, and real-time information. Find stations by line, zone, or search across Delhi NCR metro network.',
  keywords: 'Delhi Metro stations, DMRC stations, Delhi metro station list, metro stations Delhi NCR, Rajiv Chowk station, Kashmere Gate station, New Delhi metro station, Central Secretariat station, Delhi metro lines, metro interchanges Delhi',
  openGraph: {
    title: 'Delhi Metro Stations - Complete List of 289 Stations | DMRC Network',
    description: 'Discover all Delhi Metro stations with line information, interchange details, zones, and real-time data. Find stations across Red, Yellow, Blue, Green, Violet, Pink, Magenta, Orange, Grey, Aqua, Rapid lines.',
    url: 'https://mydelhimetro.in/stations',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://mydelhimetro.in/stations-og-image.jpg',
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
    title: 'Delhi Metro Stations - 289 Stations Across 12 Lines',
    description: 'Complete guide to Delhi Metro stations with line information, interchanges, zones, and real-time data.',
    images: ['https://mydelhimetro.in/stations-twitter-image.jpg'],
    site: '@DelhiMetroGuide',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/stations',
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
  return <StationsClient />;
}