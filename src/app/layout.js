import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StoreProvider from '../store/StoreProvider';
import { AuthProvider } from '../contexts/AuthContext';
import './globals.css';

export const metadata = {
  title: 'Delhi Metro Route Planner | DMRC Stations, Fares, Routes & Metro Map | Official Guide',
  description: 'Complete Delhi Metro guide with route planner, station finder, fare calculator, and metro map. Find routes between any DMRC stations, check fares, metro timings, smart card info, and tourist places accessible via Delhi Metro. Plan your journey with our AI-powered route finder.',
  keywords: 'Delhi Metro, DMRC, Metro route planner, Delhi Metro stations, Metro fare calculator, Delhi Metro map, Metro network, Smart card, Tourist places Delhi, Metro lines, Delhi travel guide, Public transport Delhi, Metro timings, Route finder, Delhi Metro app',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#c0282c',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Delhi Metro Guide" />
      </head>
      <body className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <StoreProvider>
          <AuthProvider>
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </AuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
