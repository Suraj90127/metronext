import React from 'react';
import HomeClient from './HomeClient';

export const metadata = {
  title: 'Delhi Metro Route Planner, Fare & Stations | My Delhi Metro Guide',
  description: 'Plan Delhi Metro journeys with route finder, fare calculator, station details, and metro map. Unofficial Delhi NCR metro guide for daily commuters and tourists.',
  keywords: 'Delhi Metro route planner, Delhi metro fare calculator, DMRC stations, Delhi metro map, metro route finder Delhi NCR',
  alternates: {
    canonical: 'https://www.mydelhimetro.in/',
  },
  openGraph: {
    title: 'Delhi Metro Route Planner and Fare Calculator',
    description: 'Find the fastest Delhi Metro routes, fares, interchange stations, and travel tips.',
    url: 'https://www.mydelhimetro.in/',
    type: 'website',
  },
  twitter: {
    title: 'Delhi Metro Route Planner and Fare Calculator',
    description: 'Route finder, fare details, and station-wise Delhi Metro information.',
  }
};

export default function Page() {
  return <HomeClient />;
}
