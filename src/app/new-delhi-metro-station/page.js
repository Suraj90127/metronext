// app/new-delhi-metro-station/page.jsx
import NewDelhiStationComponent from '../../components/NewDelhiStationComponent';

export const metadata = {
  title: 'New Delhi Metro Station – Yellow Line & Airport Express Route, Timings & Fare Guide',
  description:
    'New Delhi Metro Station is a major interchange connecting Yellow Line and Airport Express Line. Check metro route, timings, fare, gates, facilities, railway connectivity and nearby tourist places.',
  keywords:
    'New Delhi Metro Station, New Delhi Metro, New Delhi Metro Route, New Delhi Metro Timings, New Delhi Metro Fare, New Delhi Metro Gates, New Delhi to IGI Airport Metro, New Delhi to Rajiv Chowk Metro, Yellow Line New Delhi, Airport Express Line New Delhi, Delhi Metro Railway Station, Metro near New Delhi Railway Station',
  openGraph: {
    title: 'New Delhi Metro Station – Complete Route & Travel Guide',
    description:
      'Explore New Delhi Metro Station route map, timings, fare, gates, facilities and airport connectivity details.',
    type: 'article',
    url: 'https://mydelhimetro.in/new-delhi-metro-station',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'New Delhi Metro Station – Complete Route & Travel Guide',
    description:
      'Explore New Delhi Metro Station route map, timings, fare, gates, facilities and airport connectivity details.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/new-delhi-metro-station',
  },
};

export default function Page() {
  return <NewDelhiStationComponent />;
}