// app/rajiv-chowk-metro-station/page.jsx
import RajivChowkComponent from '../../components/RajivChowkComponent';

export const metadata = {
  title: 'Rajiv Chowk Metro Station – Yellow & Blue Line Interchange | Delhi Metro Route, Fare & Timings',
  description:
    'Rajiv Chowk Metro Station is a major Delhi Metro interchange on Yellow Line and Blue Line. Check route map, metro timings, fare, gates, facilities, nearby places and travel tips.',
  keywords:
    'Rajiv Chowk Metro Station, Rajiv Chowk Metro, Yellow Line Rajiv Chowk, Blue Line Rajiv Chowk, Rajiv Chowk Metro Route, Rajiv Chowk Metro Fare, Rajiv Chowk Metro Timings, Rajiv Chowk Metro Gates, Rajiv Chowk to New Delhi Metro, Rajiv Chowk to Kashmere Gate, Connaught Place Metro Station, Delhi Metro Interchange Station',
  openGraph: {
    title: 'Rajiv Chowk Metro Station – Delhi Metro Guide',
    description:
      'Complete guide to Rajiv Chowk Metro Station including route planner, timings, fare, gates and nearby attractions.',
    type: 'article',
    url: 'https://mydelhimetro.in/rajiv-chowk-metro-station',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rajiv Chowk Metro Station – Delhi Metro Guide',
    description:
      'Complete guide to Rajiv Chowk Metro Station including route planner, timings, fare, gates and nearby attractions.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/rajiv-chowk-metro-station',
  },
};

export default function Page() {
  return <RajivChowkComponent />;
}