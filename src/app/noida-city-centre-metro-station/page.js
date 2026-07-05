// app/noida-city-centre-metro-station/page.jsx
import NoidaCityCentreStationComponent from '../../components/NoidaCityCentreStationComponent';

export const metadata = {
  title: 'Noida City Centre Metro Station – Route, Timings, Fare & Nearby Markets',
  description:
    'Noida City Centre Metro Station is the eastern terminal of Delhi Metro Blue Line. Check metro route, timings, fare, gates, parking, nearby IT offices, Atta Market and travel guide.',
  keywords:
    'Noida City Centre Metro Station, Noida City Centre Metro Route, Noida City Centre Metro Timings, Noida City Centre Metro Fare, Noida City Centre to Rajiv Chowk Metro, Noida City Centre to New Delhi Metro, Noida City Centre to Kashmere Gate Metro, Blue Line Noida Metro, Metro near Atta Market, Metro near Sector 32 Noida, Delhi Metro Noida City Centre',
  openGraph: {
    title: 'Noida City Centre Metro Station Guide',
    description:
      'Complete guide to Noida City Centre Metro Station including Blue Line route, timings, fare, gates, parking and nearby markets.',
    type: 'article',
    url: 'https://mydelhimetro.in/noida-city-centre-metro-station',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noida City Centre Metro Station Guide',
    description:
      'Complete guide to Noida City Centre Metro Station including Blue Line route, timings, fare, gates, parking and nearby markets.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/noida-city-centre-metro-station',
  },
};

export default function Page() {
  return <NoidaCityCentreStationComponent />;
}