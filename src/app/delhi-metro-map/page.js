import React from 'react';
import MetroMap from '../../components/MetroMapPage';

export const metadata = {
  title: 'Delhi Metro Map 2026 HD | Route Map, Stations, Lines & Network Map',
  description: 'Explore Delhi Metro Map 2026 HD with all stations, route lines, airport line, Rajiv Chowk interchange, Yellow Line, Blue Line and full Delhi Metro Network Map. Download printable DMRC Metro Map.',
  keywords: 'Delhi Metro Map, Delhi Metro Map 2026, Delhi Metro Route Map, Delhi Metro Network Map, Delhi Metro Map HD, DMRC Map, Delhi Metro Full Map, Delhi Metro Stations Map, Delhi Metro Airport Line, Delhi Metro Printable Map, Delhi Metro Yellow Line, Rajiv Chowk Metro Station',
  alternates: {
    canonical: 'https://mydelhimetro.in/delhi-metro-map',
  },
  openGraph: {
    title: 'Delhi Metro Map 2026 HD | Route Map & Stations',
    description: 'Check latest Delhi Metro route map with all stations, lines and network details.',
    url: 'https://mydelhimetro.in/delhi-metro-map',
    type: 'website',
  }
};

export default function Page() {
  return <MetroMap />;
}
