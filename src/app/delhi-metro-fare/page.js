import React from 'react';
import Fares from '../../components/FaresPage';

export const metadata = {
  title: 'Delhi Metro Fare Calculator 2026 | Check Fare, Ticket Price, Smart Card Discount & Fare Chart',
  description: 'Delhi Metro Fare Calculator 2026 – Check exact fare between any two DMRC stations instantly. Updated fare chart with token price (₹10-₹60), smart card 10% discount, weekend off-peak 20% discount rates, tourist pass costs, and distance-based fare slabs. Calculate fare for Red, Yellow, Blue, Green, Violet, Pink, Magenta, Airport Express, Grey & Aqua Lines.',
  keywords: [
    // ============ PRIMARY FARE KEYWORDS (HIGHEST VOLUME) ============
    'Delhi Metro fare', 'Delhi Metro fare calculator', 'delhi metro fare',
    'Delhi Metro ticket price', 'DMRC fare calculator', 'Delhi Metro fare chart',
    'Delhi Metro fare 2026', 'metro fare Delhi', 'Delhi Metro fare check',
    'Delhi Metro fare price', 'Delhi Metro fare list',

    // ============ FARE CALCULATOR KEYWORDS ============
    'Delhi Metro fare calculator online', 'DMRC fare calculator 2026',
    'Metro fare calculator online', 'check Delhi Metro fare',
    'Delhi Metro fare between two stations', 'metro fare checker Delhi',
    'Delhi Metro fare finder', 'calculate Delhi Metro fare',
    'Delhi Metro fare enquiry', 'Delhi Metro fare search',

    // ============ FARE CHART & SLABS ============
    'Delhi Metro fare chart 2026', 'Delhi Metro fare slab',
    'Delhi Metro fare structure', 'Delhi Metro distance wise fare',
    'Delhi Metro fare table', 'Delhi Metro new fare chart',
    'DMRC fare chart', 'Delhi Metro updated fare chart',
    'Delhi Metro fare rate', 'Delhi Metro fare per km',

    // ============ TICKET PRICE KEYWORDS ============
    'Delhi Metro token price', 'Delhi Metro ticket rate',
    'Delhi Metro minimum fare', 'Delhi Metro maximum fare',
    'Delhi Metro ticket cost', 'Delhi Metro cheapest fare',
    'Delhi Metro token fare 2026', 'metro ticket price Delhi',
    'DMRC ticket price', 'Delhi Metro single journey ticket price',

    // ============ SMART CARD & DISCOUNT ============
    'Delhi Metro smart card fare', 'Delhi Metro smart card discount',
    'DMRC smart card fare calculator', 'Delhi Metro card fare',
    'Delhi Metro smart card 10% discount', 'metro card fare Delhi',
    'Delhi Metro smart card vs token fare', 'Delhi Metro card price',
    'Delhi Metro smart card recharge', 'DMRC smart card balance',
    'Delhi Metro card online recharge',

    // ============ OFF-PEAK & WEEKEND DISCOUNT ============
    'Delhi Metro weekend off-peak rates', 'Delhi Metro off-peak fare',
    'Delhi Metro off-peak discount', 'Delhi Metro weekend fare discount',
    'Delhi Metro 20% off-peak discount', 'Delhi Metro off-peak hours fare',
    'Delhi Metro off-peak timing fare', 'DMRC off-peak discount',

    // ============ FARE HIKE / UPDATE ============
    'Delhi Metro fare hike 2025', 'Delhi Metro fare increase',
    'Delhi Metro new fare', 'Delhi Metro fare update',
    'Delhi Metro fare revision', 'Delhi Metro fare hike latest',
    'DMRC fare hike', 'Delhi Metro new rates',
    'Delhi Metro fare change 2026',

    // ============ TOURIST PASS ============
    'Delhi Metro tourist card', 'Delhi Metro tourist pass price',
    'Delhi Metro 1 day tourist card', 'Delhi Metro 3 day tourist card',
    'DMRC tourist card fare', 'Delhi Metro tourist pass cost',
    'Delhi Metro unlimited travel card',

    // ============ POPULAR STATION FARE QUERIES ============
    'Rajiv Chowk to Huda City Centre fare',
    'Kashmere Gate to Botanical Garden fare',
    'New Delhi to IGI Airport metro fare',
    'Rajiv Chowk to Dwarka metro fare',
    'Rajiv Chowk to Noida City Centre fare',
    'Chandni Chowk to Saket metro fare',
    'New Delhi to Noida metro fare',
    'Delhi to Gurgaon metro fare',
    'Dwarka to Rajiv Chowk metro fare',
    'Kashmere Gate to Rajiv Chowk fare',
    'AIIMS to Rajiv Chowk metro fare',
    'Hauz Khas to Rajiv Chowk fare',

    // ============ LINE-WISE FARE KEYWORDS ============
    'Yellow Line fare', 'Blue Line fare', 'Red Line fare',
    'Pink Line fare', 'Magenta Line fare', 'Violet Line fare',
    'Airport Express fare', 'Orange Line fare Delhi Metro',
    'Green Line fare', 'Grey Line fare', 'Aqua Line fare',

    // ============ LONG-TAIL / AI-SEARCH KEYWORDS ============
    'how much is Delhi Metro fare', 'Delhi Metro fare kya hai',
    'what is the fare of Delhi Metro', 'how to check Delhi Metro fare',
    'Delhi Metro fare from one station to another',
    'how to calculate Delhi Metro fare online',
    'Delhi Metro fare for students', 'Delhi Metro fare for senior citizens',
    'maximum fare in Delhi Metro', 'minimum fare in Delhi Metro',
    'Delhi Metro fare calculator with route',
    'Delhi Metro fare and route planner',
    'Delhi Metro distance and fare calculator',

    // ============ COMPARISON KEYWORDS ============
    'Delhi Metro vs bus fare', 'Delhi Metro vs auto fare',
    'Delhi Metro vs cab fare', 'cheapest way to travel Delhi Metro',
    'Mumbai Metro vs Delhi Metro fare',
  ],
  alternates: {
    canonical: 'https://metronext.in/delhi-metro-fare',
  },
  openGraph: {
    title: 'Delhi Metro Fare Calculator 2026 | Check Fare Between Any Two Stations | MetroNext',
    description: 'Check exact Delhi Metro fare between any 2 stations – Token price, smart card discount, off-peak rates, tourist pass & updated fare chart 2026. All 289+ stations covered.',
    url: 'https://metronext.in/delhi-metro-fare',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Delhi Metro Fare Calculator - Check Fare Between Stations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Fare Calculator 2026 | Ticket Price & Fare Chart',
    description: 'Check Delhi Metro fare instantly – Token price ₹11-₹64, smart card 10% discount, off-peak 20% discount. Calculate fare between any stations.',
    images: ['/og-image.png'],
  },
};

// JSON-LD Structured Data for Google rich results
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // BreadcrumbList
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://metronext.in/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Delhi Metro Fare Calculator',
          item: 'https://metronext.in/delhi-metro-fare',
        },
      ],
    },
    // WebApplication schema
    {
      '@type': 'WebApplication',
      name: 'Delhi Metro Fare Calculator',
      url: 'https://metronext.in/delhi-metro-fare',
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Web',
      description: 'Calculate exact Delhi Metro fare between any two stations with smart card discount, off-peak rates, and distance-based fare slabs.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      featureList: [
        'Fare calculation between 289+ stations',
        'Token and smart card fare comparison',
        'Off-peak discount calculation',
        'Distance-based fare slabs',
        'Tourist card pricing',
        'Updated fare chart 2026',
      ],
    },
    // FAQPage for fare-related questions
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the Delhi Metro fare in 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro fares in 2026 range from ₹11 (minimum fare for up to 2 km) to ₹64 (maximum fare for 32+ km). Fares are distance-based with slabs: ₹10 (0-2 km), ₹20 (2-5 km), ₹30 (5-12 km), ₹40 (12-21 km), ₹50 (21-32 km), ₹60 (32+ km).',
          },
        },
        {
          '@type': 'Question',
          name: 'How much discount on Delhi Metro smart card?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro smart card users get a flat 10% discount on all fares compared to token prices. Additionally, during off-peak hours (6 AM-8 AM, 12 PM-5 PM, and after 10 PM), smart card users can avail an extra 20% discount.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is Delhi Metro off-peak fare discount?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro offers 20% discount during off-peak hours for smart card users. Off-peak hours are 6 AM to 8 AM, 12 PM to 5 PM, and 10 PM onwards. This discount is applicable on top of the regular 10% smart card discount.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the fare from Rajiv Chowk to Millennium City Centre Gurugram (HUDA City Centre)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rajiv Chowk to Millennium City Centre Gurugram (formerly HUDA City Centre) is about 28.6 km on the Yellow Line, so the token fare is ₹54 on weekdays and Saturdays and ₹43 on Sundays and national holidays. With a smart card it is ₹48.60, or ₹43.20 in off-peak hours (before 8 AM, 12–5 PM and after 9 PM).',
          },
        },
        {
          '@type': 'Question',
          name: 'How to check Delhi Metro fare between two stations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use MetroNext Fare Calculator at metronext.in/delhi-metro-fare. Select source and destination stations to get exact token fare, smart card fare, distance, and travel time instantly for all 289+ stations.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the maximum fare in Delhi Metro?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The maximum fare in Delhi Metro is ₹64 for distances above 32 km. For Airport Express Line, the maximum fare is ₹60 from New Delhi to Dwarka Sector 21.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is Delhi Metro tourist card price?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro offers tourist smart cards: 1-day card costs ₹200 (with ₹50 refundable deposit) for unlimited travel, and 3-day card costs ₹500 (with ₹50 refundable deposit) for unlimited travel across all metro lines.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the fare from New Delhi to IGI Airport by metro?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Airport Express (Orange Line) has its own fare chart, separate from the regular ₹11–₹64 slabs, so check the current New Delhi–IGI Airport T3 fare at the station or in the DMRC app. The ride takes about 20 minutes with no interchange.',
          },
        },
      ],
    },
    // Table schema for fare chart
    {
      '@type': 'Table',
      about: 'Delhi Metro Fare Chart 2026',
      name: 'Delhi Metro Distance-Based Fare Slabs 2026',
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
      <Fares />
    </>
  );
}

