import React from 'react';
import Fares from '../../components/FaresPage';

export const metadata = {
  title: 'Delhi Metro Fare Calculator 2026 – Route, Ticket Price & Smart Card Fare',
  description: 'Use our Delhi Metro Fare Calculator to check exact fare between any two stations. Find token fare, smart card discount, route details, travel time and Delhi Metro ticket price instantly.',
  keywords: 'Delhi Metro Fare Calculator, Delhi Metro Fare, DMRC Fare Calculator, Delhi Metro Ticket Price, Metro Fare Calculator, Delhi Metro Fare Chart, Delhi Metro Smart Card Fare',
  alternates: {
    canonical: 'https://mydelhimetro.in/delhi-metro-fare',
  }
};

export default function Page() {
  return <Fares />;
}
