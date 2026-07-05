// app/places/page.jsx
// ✅ Server Component - NO "use client"
import PlacesClient from './PlacesClient';

export const metadata = {
  title: 'Tourist Places in Delhi - Metro Accessible Attractions | DMRC Guide',
  description: 'Discover top tourist places in Delhi with nearest metro stations. Visit Red Fort, India Gate, Qutub Minar, Lotus Temple, and more. Complete Delhi sightseeing guide with metro connectivity.',
  keywords: 'Delhi tourist places, Places to visit in Delhi, Delhi Metro tourist attractions, Red Fort, Qutub Minar, India Gate, Lotus Temple, Delhi monuments, Historical places Delhi, Delhi Metro stations near tourist places, Delhi travel guide, Delhi sightseeing, Metro accessible tourist spots, Delhi heritage sites, Connaught Place, Chandni Chowk, Akshardham Temple, Humayun Tomb, Delhi attractions, Delhi tourism, Delhi NCR sightseeing, Old Delhi tourist places, New Delhi attractions',
  openGraph: {
    title: 'Tourist Places in Delhi - Metro Accessible Attractions | DMRC Guide',
    description: 'Plan your Delhi sightseeing with metro connectivity. Find nearest stations for Red Fort, India Gate, Qutub Minar, Lotus Temple, and 50+ tourist places.',
    url: 'https://mydelhimetro.in/places',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://mydelhimetro.in/places-og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Delhi Tourist Places Map',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tourist Places in Delhi - Metro Accessible Attractions',
    description: 'Find 50+ tourist places in Delhi with nearest metro stations, categories, travel tips, and best time to visit.',
    images: ['https://mydelhimetro.in/places-twitter-image.jpg'],
    site: '@DelhiMetroGuide',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/places',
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
  return <PlacesClient />;
}