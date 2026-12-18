import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Analytics from '../components/Analytics';
import StoreProvider from '../store/StoreProvider';
import { AuthProvider } from '../contexts/AuthContext';
import './globals.css';
import { SITE_URL } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'MyDelhi Metro',
  manifest: '/manifest.webmanifest',
  title: {
    default: 'MyDelhi Metro – Delhi Metro Route Finder, Fare & Map 2026',
    template: '%s | MyDelhi Metro',
  },
  description: 'Delhi Metro complete guide 2026 – Plan your metro route with smart route planner, fare calculator, interactive metro map, all 300+ station details, timings, smart card recharge, nearest station finder & tourist places near Delhi Metro. Lines covered – Red, Yellow, Blue, Green, Violet, Pink, Magenta, Orange Airport Express & Grey Line.',
  keywords: [
    // Primary high-volume keywords
    'Delhi Metro', 'delhi metro', 'DMRC', 'Delhi Metro Rail Corporation',
    'Delhi Metro route planner', 'Delhi Metro fare calculator', 'Delhi Metro map',
    'Delhi Metro stations', 'Delhi Metro timings', 'Delhi Metro route',
    'Delhi Metro route map', 'Delhi Metro map 2026',
    // Fare & ticket related
    'Delhi Metro fare', 'Delhi Metro fare chart', 'Delhi Metro ticket price',
    'Delhi Metro fare list', 'Metro fare Delhi', 'DMRC fare calculator',
    'Delhi Metro token price', 'Delhi Metro smart card',
    // Map related
    'Delhi Metro map PDF', 'Delhi Metro map with distance',
    'Delhi Metro network map', 'Delhi Metro interactive map',
    'Delhi Metro map HD', 'DMRC metro map',
    // Station related
    'Delhi Metro stations list', 'Delhi Metro nearby stations',
    'nearest metro station', 'Delhi Metro station finder',
    'metro station near me Delhi', 'DMRC stations',
    // Line related
    'Delhi Metro lines', 'Delhi Metro Red Line', 'Delhi Metro Yellow Line',
    'Delhi Metro Blue Line', 'Delhi Metro Green Line', 'Delhi Metro Violet Line',
    'Delhi Metro Pink Line', 'Delhi Metro Magenta Line', 'Delhi Metro Orange Line',
    'Airport Express Line Delhi', 'Delhi Metro Grey Line',
    // Route & travel
    'Delhi Metro route finder', 'metro route Delhi NCR',
    'Delhi Metro shortest route', 'Delhi Metro interchange stations',
    'Delhi Metro travel guide', 'Delhi public transport',
    // Tourism & places
    'tourist places near Delhi Metro', 'Delhi tourist guide metro',
    'Delhi sightseeing by metro', 'places to visit in Delhi by metro',
    'India Gate metro station', 'Red Fort metro', 'Qutub Minar metro',
    // Timing & schedule
    'Delhi Metro timing today', 'Delhi Metro first train', 'Delhi Metro last train',
    'DMRC train schedule', 'Delhi Metro Sunday timing',
    // Smart card & recharge
    'Delhi Metro smart card recharge', 'DMRC smart card balance',
    'Delhi Metro card online recharge',
    // Expansion & new
    'Delhi Metro expansion 2026', 'Delhi Metro Phase 4',
    'Delhi Metro new stations', 'Delhi Metro upcoming lines',
  ],
  authors: [{ name: 'MyDelhi Metro' }],
  creator: 'MyDelhi Metro',
  publisher: 'MyDelhi Metro',
  formatDetection: {
    telephone: true,
    email: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://mydelhimetro.in',
    siteName: 'MyDelhi Metro - Delhi Metro Guide',
    title: 'Delhi Metro Guide 2026 | Route Planner, Fare Calculator, Map & Stations',
    description: 'Complete Delhi Metro guide – Route planner, fare calculator, interactive map, 300+ stations, timings, smart card info & tourist places. Plan your metro journey now!',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Delhi Metro Route Planner & Map - MyDelhi Metro',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Guide 2026 | Route Planner, Fare & Map',
    description: 'Plan Delhi Metro routes, check fares, explore stations & metro map. Your Delhi Metro travel companion. Independent guide, not affiliated with DMRC.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'travel',
  classification: 'Public Transport Guide',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#2563eb',
};

const ADSENSE_CLIENT = 'ca-pub-2498552585734835';

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Delhi Metro Guide" />
        {/* Google AdSense: account meta + loader (async, so it does not block rendering) */}
        <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
        <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <StoreProvider>
          <AuthProvider>
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </AuthProvider>
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  );
}
