import React from 'react';
import RoutePlanner from '../../components/RoutePlanner';

export const metadata = {
  title: 'Delhi Metro Route Planner | Find Between Stations Routes, Metro Route & Delhi Metro Map',
  description: 'Delhi Metro Route Planner to find between stations routes with Metro Route details, Route Map, Network Map, Metro Stations, Metro Lines, Yellow Line / Blue Line and Delhi Metro Map guidance.',
  keywords: 'Delhi Metro, Find Between Stations Routes, Metro Route, Route Planner, Route Map, Network Map, Metro Stations, Metro Lines, Yellow Line, Blue Line, Delhi Metro Map',
  alternates: {
    canonical: 'https://www.mydelhimetro.in/route-planner',
  },
  openGraph: {
    title: 'Delhi Metro Route Planner | Metro Route, Route Map and Network Map',
    description: 'Find Between Stations Routes on Delhi Metro with Metro Route details, Metro Stations coverage, Metro Lines information and Delhi Metro Map support.',
    url: 'https://www.mydelhimetro.in/route-planner',
    type: 'website',
  },
  twitter: {
    title: 'Delhi Metro Route Planner | Metro Route and Delhi Metro Map',
    description: 'Find Between Stations Routes using Route Planner with Route Map, Network Map, Metro Stations and Metro Lines details.',
    card: 'summary_large_image',
  }
};

export default function Page() {
  return <RoutePlanner />;
}
