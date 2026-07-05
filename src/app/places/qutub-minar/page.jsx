// app/places/qutub-minar/page.jsx
// ✅ Server Component - NO "use client"
import QutubMinarClient from './QutubMinarClient';

export const metadata = {
  title: 'Qutub Minar Delhi Guide | Nearest Metro, Timings, Entry Fee & History',
  description: 'Complete travel guide to Qutub Minar Delhi including nearest metro station, ticket price, timings, history, UNESCO World Heritage status and nearby attractions. Easily reachable via Qutub Minar metro station on Yellow Line.',
  keywords: 'Qutub Minar Delhi, Qutub Minar nearest metro station, Qutub Minar timings, Qutub Minar entry fee, Qutub Minar Delhi history, Qutub Minar UNESCO World Heritage Site, Qutub Minar ticket price, Qutub Minar metro station Yellow Line, Qutub Minar location Delhi, Qutub Minar Delhi how to reach, places to visit near Qutub Minar, Qutub Minar complex, Qutub Minar architecture, Qutub Minar height, Qutub Minar Delhi tourism, Qutub Minar Delhi travel guide, Qutub Minar Iron Pillar, Qutub Minar Delhi photography, best time to visit Qutub Minar, Qutub Minar nearby attractions, Delhi tourist places near metro',
  openGraph: {
    title: 'Qutub Minar Delhi - Complete Travel Guide | UNESCO World Heritage Site',
    description: 'Plan your visit to Qutub Minar with nearest metro station Qutub Minar (Yellow Line), entry fee ₹40, timings 7:00 AM - 5:00 PM, history and UNESCO World Heritage information.',
    url: 'https://mydelhimetro.in/places/qutub-minar',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://mydelhimetro.in/qutub-minar-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Qutub Minar Delhi - UNESCO World Heritage Site',
      },
    ],
    locale: 'en_IN',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qutub Minar Delhi - Timings, Entry Fee & Metro Guide',
    description: 'Complete guide to Qutub Minar with nearest metro station, entry fee ₹40, timings 7 AM - 5 PM, history, UNESCO World Heritage status, and nearby attractions.',
    images: ['https://mydelhimetro.in/qutub-minar-twitter-image.jpg'],
    site: '@DelhiMetroGuide',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/places/qutub-minar',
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
  name: 'Qutub Minar',
  description: 'Qutub Minar is a UNESCO World Heritage Site and the tallest brick minaret in the world, located in Delhi, India.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mehrauli',
    addressRegion: 'Delhi',
    addressCountry: 'India',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '28.5244',
    longitude: '77.1855',
  },
  touristType: 'Heritage Tourism',
  keywords:
    'Qutub Minar Delhi, Qutub Minar nearest metro station, Qutub Minar timings, Qutub Minar entry fee, Qutub Minar Delhi history, Qutub Minar UNESCO World Heritage Site, Qutub Minar ticket price',
};

export default function Page() {
  return <QutubMinarClient />;
}