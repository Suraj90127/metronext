import React from 'react';
import HomeClient from './HomeClient';

export const metadata = {
  title: 'Delhi Metro Route Planner | Fare Calculator, Metro Map, Stations & Timings 2026',
  description: 'Delhi Metro route planner – Find fastest routes between any 2 stations, calculate fares, view interactive metro map, check train timings, explore 300+ stations across Red, Yellow, Blue, Violet, Pink, Magenta, Green, Orange & Grey Lines. Smart card recharge, nearest station finder & Delhi tourist places by metro.',
  keywords: [
    // Primary keywords (highest search volume from Google SERP)
    'Delhi Metro', 'delhi metro', 'Delhi Metro route planner',
    'Delhi Metro fare', 'Delhi Metro map', 'Delhi Metro stations',
    'Delhi Metro timings', 'Delhi Metro route', 'DMRC',
    // Route & planner keywords
    'Delhi Metro route map', 'Delhi Metro route finder',
    'Delhi Metro shortest route', 'metro route planner Delhi',
    'find Delhi Metro route', 'Delhi Metro interchange',
    'Delhi Metro route map 2026', 'Delhi Metro directions',
    // Fare keywords
    'Delhi Metro fare calculator', 'Delhi Metro fare chart 2026',
    'Delhi Metro ticket price', 'Delhi Metro fare list',
    'Metro fare from [station] to [station]', 'DMRC fare',
    'Delhi Metro minimum fare', 'Delhi Metro maximum fare',
    // Map keywords
    'Delhi Metro map 2026', 'Delhi Metro map with distance',
    'Delhi Metro map PDF', 'Delhi Metro map HD',
    'Delhi Metro network map', 'Delhi Metro interactive map',
    'DMRC metro map', 'Delhi Metro all lines map',
    // Station keywords
    'Delhi Metro stations list', 'Delhi Metro nearby stations',
    'nearest metro station', 'metro station near me',
    'Delhi Metro station finder', 'DMRC stations list',
    'Delhi Metro all stations', 'Delhi Metro station information',
    // Line-specific keywords
    'Delhi Metro Red Line', 'Delhi Metro Yellow Line', 'Delhi Metro Blue Line',
    'Delhi Metro Green Line', 'Delhi Metro Violet Line', 'Delhi Metro Pink Line',
    'Delhi Metro Magenta Line', 'Delhi Metro Orange Line Airport Express',
    'Delhi Metro Grey Line', 'Delhi Metro Aqua Line',
    // Timing keywords
    'Delhi Metro timing today', 'Delhi Metro first train time',
    'Delhi Metro last train time', 'DMRC train schedule',
    'Delhi Metro Sunday timing', 'Delhi Metro holiday timing',
    // Smart card keywords
    'Delhi Metro smart card', 'Delhi Metro smart card recharge',
    'DMRC card balance check', 'Delhi Metro card online recharge',
    // Tourist & places keywords
    'tourist places near Delhi Metro', 'places to visit in Delhi by metro',
    'Delhi sightseeing by metro', 'India Gate nearest metro station',
    'Red Fort nearest metro', 'Qutub Minar metro station',
    'Lotus Temple metro station', 'Akshardham metro station',
    'Connaught Place metro', 'Delhi tourist guide metro',
    // Long-tail keywords
    'how to travel in Delhi Metro', 'Delhi Metro guide for tourists',
    'Delhi Metro travel tips', 'best app for Delhi Metro',
    'Delhi Metro expansion 2026', 'Delhi Metro Phase 4',
    'Delhi NCR metro', 'Noida Metro', 'Gurgaon Metro',
    'Delhi Metro lost and found', 'Delhi Metro rules',
  ],
  alternates: {
    canonical: 'https://metronext.in/',
  },
  openGraph: {
    title: 'Delhi Metro Route Planner & Fare Calculator 2026 | MetroNext',
    description: 'Plan Delhi Metro journeys instantly – Route finder, fare calculator, interactive map, 300+ stations, train timings & tourist places accessible via Delhi Metro.',
    url: 'https://metronext.in/',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Delhi Metro Route Planner - MetroNext',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Route Planner & Fare Calculator | MetroNext',
    description: 'Find fastest Delhi Metro routes, fares, stations, map & timings. Your complete DMRC travel companion for Delhi NCR.',
    images: ['/og-image.png'],
  },
};

// JSON-LD Structured Data for rich snippets in Google
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://metronext.in/#website',
      url: 'https://metronext.in/',
      name: 'MetroNext - Delhi Metro Guide',
      description: 'Delhi Metro route planner, fare calculator, metro map, stations & timings guide',
      publisher: { '@id': 'https://metronext.in/#organization' },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: 'https://metronext.in/stations?q={search_term_string}',
        },
        'query-input': 'required name=search_term_string',
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Organization',
      '@id': 'https://metronext.in/#organization',
      name: 'MetroNext',
      url: 'https://metronext.in/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://metronext.in/logo.png',
        width: 512,
        height: 512,
      },
      sameAs: [],
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://metronext.in/#webapp',
      name: 'Delhi Metro Route Planner',
      url: 'https://metronext.in/route-planner',
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Web',
      description: 'Find the fastest Delhi Metro route between any two stations with fare details, interchange info and travel time.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      featureList: [
        'Route planning between 300+ stations',
        'Fare calculation',
        'Interactive metro map',
        'Station finder',
        'Travel time estimation',
        'Interchange information',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://metronext.in/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How to plan a route on Delhi Metro?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use MetroNext route planner – Select your source and destination station, and get the fastest route with fare, travel time, and interchange details instantly.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are Delhi Metro timings?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro trains generally run from about 5:30 AM to about 11:30 PM. First and last train times vary by line and station, and the Airport Express starts earlier, around 4:45 AM.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many lines does Delhi Metro have?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro has 12 lines with about 303 stations and 416 km of track (December 2026): Red, Yellow, Blue (with its Vaishali branch), Green, Violet, Pink (a full ring since March 2026), Magenta, Grey, Airport Express (Orange), Rapid Metro Gurugram and the Noida Metro Aqua Line.',
          },
        },
        {
          '@type': 'Question',
          name: 'How to calculate Delhi Metro fare?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use the MetroNext fare calculator – Enter source and destination stations to get exact fare, distance, and travel time. Since 25 August 2025 token fares range from ₹11 to ₹64, with lower fares on Sundays and national holidays.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the nearest metro station to India Gate?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The nearest metro station to India Gate is Central Secretariat on the Yellow and Violet Lines, approximately 1.5 km away.',
          },
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}

