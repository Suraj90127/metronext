// app/places/india-gate/page.jsx
// ✅ Server Component - NO "use client"
import IndiaGateClient from './IndiaGateClient';

export const metadata = {
  title: 'India Gate Delhi Guide | Nearest Metro, Timings, Entry Fee & Travel Tips',
  description: 'Complete travel guide to India Gate Delhi including nearest metro station, timings, entry fee, history, nearby attractions and travel tips. Easily reachable via Central Secretariat metro station.',
  keywords: 'India Gate Delhi, India Gate New Delhi, India Gate nearest metro station, Central Secretariat metro station India Gate, India Gate timings, India Gate entry fee, India Gate Delhi history, India Gate location Delhi, India Gate night view, India Gate Delhi tourism, places to visit near India Gate, India Gate Rajpath Delhi, India Gate Delhi travel guide, Delhi tourist places near metro, Delhi war memorial India Gate, India Gate Amar Jawan Jyoti, India Gate New Delhi coordinates, how to reach India Gate by metro, India Gate Delhi night photography, best time to visit India Gate Delhi',
  openGraph: {
    title: 'India Gate Delhi - Complete Travel Guide | Metro Access, Timings & History',
    description: 'Plan your visit to India Gate with nearest metro station Central Secretariat (Yellow/Violet Line), free entry, 24/7 open, history and nearby attractions.',
    url: 'https://mydelhimetro.in/places/india-gate',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://mydelhimetro.in/india-gate-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'India Gate Delhi - National War Memorial',
      },
    ],
    locale: 'en_IN',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'India Gate Delhi - Timings, Entry Fee & Metro Guide',
    description: 'Complete guide to India Gate with nearest metro station, free entry, 24/7 timings, history, and nearby attractions.',
    images: ['https://mydelhimetro.in/india-gate-twitter-image.jpg'],
    site: '@DelhiMetroGuide',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/places/india-gate',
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

// ✅ JSON-LD Structured Data
export const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  name: 'India Gate',
  description: 'India Gate is a national war memorial located in New Delhi commemorating Indian soldiers who died in World War I.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    addressCountry: 'India',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '28.6129',
    longitude: '77.2295',
  },
  touristType: 'Heritage Tourism',
  keywords:
    'India Gate Delhi, India Gate New Delhi, India Gate nearest metro station, Central Secretariat metro station India Gate, India Gate timings, India Gate entry fee, India Gate Delhi history',
};

export default function Page() {
  return <IndiaGateClient />;
}