// app/places/red-fort-delhi/page.jsx
// ✅ Server Component - NO "use client"
import RedFortClient from './RedFortClient';

export const metadata = {
  title: 'Red Fort Delhi (Lal Qila) Guide | Timings, Entry Fee, Nearest Metro Station',
  description: 'Complete travel guide to Red Fort (Lal Qila) Delhi including nearest metro station, ticket price, timings, history, and nearby attractions. Easily reachable via Lal Qila metro station on Violet Line.',
  keywords: 'Red Fort Delhi, Lal Qila Delhi, Red Fort nearest metro station, Lal Qila metro station, Red Fort Delhi timings, Red Fort entry fee, Red Fort Delhi history, Red Fort Delhi ticket price, Red Fort UNESCO World Heritage Site, Red Fort India Independence Day speech, Red Fort location Delhi, Red Fort Delhi how to reach, Red Fort nearest metro station violet line, places to visit near Red Fort Delhi, tourist places near Red Fort Delhi, Delhi tourist places by metro, Delhi heritage monuments, Delhi Mughal architecture, Lal Qila Old Delhi, Red Fort Chandni Chowk, Red Fort Delhi travel guide',
  openGraph: {
    title: 'Red Fort Delhi (Lal Qila) - Complete Travel Guide | Metro Access',
    description: 'Plan your visit to Red Fort with nearest metro station Lal Qila (Violet Line), entry fee ₹35, timings 9:30 AM - 4:30 PM, history and nearby attractions.',
    url: 'https://mydelhimetro.in/places/red-fort-delhi',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://mydelhimetro.in/red-fort-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Red Fort Delhi - UNESCO World Heritage Site',
      },
    ],
    locale: 'en_IN',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Red Fort Delhi (Lal Qila) - Timings, Entry Fee & Metro Guide',
    description: 'Complete guide to Red Fort with nearest metro station, ticket price, timings, history, and nearby attractions.',
    images: ['https://mydelhimetro.in/red-fort-twitter-image.jpg'],
    site: '@DelhiMetroGuide',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/places/red-fort-delhi',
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
  name: 'Red Fort',
  description:
    'Red Fort (Lal Qila) is a UNESCO World Heritage Site in Delhi built by Mughal Emperor Shah Jahan.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Old Delhi',
    addressRegion: 'Delhi',
    addressCountry: 'India',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '28.6562',
    longitude: '77.2410',
  },
  touristType: 'Heritage Tourism',
  keywords:
    'Red Fort Delhi, Lal Qila Delhi, Red Fort nearest metro station, Lal Qila metro station, Red Fort timings, Red Fort entry fee, Red Fort history, Red Fort UNESCO World Heritage Site',
};

export default function Page() {
  return <RedFortClient />;
}