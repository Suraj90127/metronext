// app/kashmere-gate-metro-station/page.jsx
import KashmereGateStationComponent from '../../components/KashmereGateStationComponent';

export const metadata = {
  title: 'Kashmere Gate Metro Station – Red, Yellow & Violet Line Interchange Guide',
  description:
    'Kashmere Gate Metro Station is Delhi Metro\'s first and only triple interchange connecting Red Line, Yellow Line and Violet Line. Check timings, route map, fare, ISBT connectivity, exits and nearby tourist places.',
  keywords:
    'Kashmere Gate Metro Station, Kashmere Gate Metro, Kashmere Gate Metro Route, Kashmere Gate Metro Timings, Kashmere Gate Metro Fare, Red Line Kashmere Gate, Yellow Line Kashmere Gate, Violet Line Kashmere Gate, Kashmere Gate to Rajiv Chowk Metro, Kashmere Gate to New Delhi Metro, Metro near ISBT Delhi, Triple Interchange Delhi Metro',
  openGraph: {
    title: 'Kashmere Gate Metro Station – Triple Interchange Guide',
    description:
      'Complete guide to Kashmere Gate Metro Station including Red, Yellow and Violet line connectivity, timings, fare, exits and ISBT access.',
    type: 'article',
    url: 'https://mydelhimetro.in/kashmere-gate-metro-station',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kashmere Gate Metro Station – Triple Interchange Guide',
    description:
      'Complete guide to Kashmere Gate Metro Station including Red, Yellow and Violet line connectivity, timings, fare, exits and ISBT access.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/kashmere-gate-metro-station',
  },
};

export default function Page() {
  return <KashmereGateStationComponent />;
}