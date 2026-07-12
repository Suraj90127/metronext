import React from 'react';
import RoutePlanner from '../../components/RoutePlanner';

export const metadata = {
  title: 'Delhi Metro Route Planner 2026 | Find Route Between Any Two Stations | Fare, Time & Map',
  description: 'Delhi Metro Route Planner – Find the fastest route between any 2 metro stations instantly. Get route details with fare, travel time, number of stops, interchange stations, and line changes. Covers all 289+ stations across Red, Yellow, Blue, Green, Violet, Pink, Magenta, Orange Airport Express, Grey & Aqua Lines. Rajiv Chowk to Huda City Centre, Kashmere Gate to Botanical Garden, New Delhi to IGI Airport – plan any metro route now!',
  keywords: [
    // ============ PRIMARY ROUTE KEYWORDS (HIGHEST VOLUME) ============
    'Delhi Metro route planner', 'Delhi Metro route', 'Delhi Metro route finder',
    'Delhi Metro route map', 'find route Delhi Metro', 'metro route planner',
    'Delhi Metro between stations', 'Delhi Metro find route',
    'DMRC route planner', 'DMRC route finder', 'Delhi Metro directions',
    'Delhi Metro shortest route', 'Delhi Metro fastest route',
    'Delhi Metro route planner 2026', 'metro route planner online',

    // ============ STATION-TO-STATION POPULAR ROUTES ============
    // Rajiv Chowk routes (busiest station)
    'Rajiv Chowk to Huda City Centre metro route',
    'Rajiv Chowk to Dwarka metro route',
    'Rajiv Chowk to Noida City Centre metro route',
    'Rajiv Chowk to Kashmere Gate metro route',
    'Rajiv Chowk to Botanical Garden metro route',
    'Rajiv Chowk to IGI Airport metro route',
    'Rajiv Chowk to Chandni Chowk metro route',
    'Rajiv Chowk to Hauz Khas metro route',
    'Rajiv Chowk to Saket metro route',

    // Kashmere Gate routes (major interchange)
    'Kashmere Gate to Rajiv Chowk metro route',
    'Kashmere Gate to Huda City Centre metro route',
    'Kashmere Gate to Botanical Garden metro route',
    'Kashmere Gate to Dwarka metro route',
    'Kashmere Gate to Rithala metro route',
    'Kashmere Gate to AIIMS metro route',
    'Kashmere Gate to Noida metro route',

    // New Delhi station routes
    'New Delhi to Dwarka metro route',
    'New Delhi metro to IGI Airport',
    'New Delhi to Noida City Centre metro',
    'New Delhi to Gurgaon metro route',
    'New Delhi to Huda City Centre metro',
    'New Delhi to Chandni Chowk metro',
    'New Delhi to Kashmere Gate metro',

    // Airport routes (high search volume)
    'Delhi Metro to airport', 'IGI Airport metro route',
    'metro route to Delhi Airport',
    'Rajiv Chowk to IGI Airport metro',
    'New Delhi to Airport Express metro',
    'Dwarka Sector 21 to IGI Airport metro',
    'Delhi Airport to Connaught Place metro',
    'Delhi Airport metro route planner',

    // Noida routes
    'Delhi to Noida metro route', 'Noida City Centre metro route',
    'Botanical Garden to Rajiv Chowk metro',
    'Noida Sector 18 to Rajiv Chowk metro',
    'Noida to Delhi metro route planner',
    'Noida Electronic City metro route',

    // Gurgaon/Gurugram routes
    'Delhi to Gurgaon metro route', 'Huda City Centre metro route',
    'IFFCO Chowk to Rajiv Chowk metro',
    'MG Road to Rajiv Chowk metro',
    'Guru Dronacharya to New Delhi metro',
    'Sikandarpur metro route',

    // Dwarka routes
    'Dwarka to Rajiv Chowk metro route',
    'Dwarka Sector 21 to Rajiv Chowk metro',
    'Dwarka to Noida City Centre metro',
    'Dwarka to New Delhi metro route',

    // Popular tourist destination routes
    'metro route to India Gate', 'metro route to Red Fort',
    'metro route to Qutub Minar', 'metro route to Lotus Temple',
    'metro route to Akshardham', 'metro route to Chandni Chowk',
    'metro route to Connaught Place', 'metro route to Sarojini Nagar',
    'metro route to Khan Market', 'metro route to Hauz Khas Village',
    'metro route to Karol Bagh', 'metro route to Lajpat Nagar market',
    'metro route to Nehru Place', 'metro route to Select City Walk',

    // ============ LINE-SPECIFIC ROUTE KEYWORDS ============
    'Red Line metro route', 'Yellow Line metro route', 'Blue Line metro route',
    'Green Line metro route', 'Violet Line metro route', 'Pink Line metro route',
    'Magenta Line metro route', 'Airport Express route',
    'Grey Line metro route', 'Aqua Line metro route',
    'Delhi Metro interchange stations', 'Delhi Metro line change',

    // ============ LONG-TAIL / AI-SEARCH KEYWORDS ============
    'how to go from Rajiv Chowk to Huda City Centre by metro',
    'how to reach IGI Airport by Delhi Metro',
    'how to go from New Delhi to Noida by metro',
    'which metro line from Kashmere Gate to Dwarka',
    'Delhi Metro route from Chandni Chowk to Saket',
    'fastest metro route Delhi NCR',
    'how many stations from Rajiv Chowk to Botanical Garden',
    'Delhi Metro interchange route finder',
    'best route Delhi Metro with less interchange',
    'Delhi Metro travel time between stations',
    'Delhi Metro route with fare and time',
    'find metro route between two stations Delhi',
    'plan my Delhi Metro journey',
    'Delhi Metro trip planner',
    'how to reach by Delhi Metro',
    'Delhi Metro navigation',
    'Delhi Metro journey planner',
    'metro route planner India',

    // ============ FARE + ROUTE COMBINED KEYWORDS ============
    'Delhi Metro route with fare', 'Delhi Metro fare between stations',
    'Delhi Metro fare and route planner',
    'metro fare from Rajiv Chowk to Huda City Centre',
    'Delhi Metro fare Kashmere Gate to Botanical Garden',
    'Delhi Metro fare calculator with route',

    // ============ INTERCHANGE KEYWORDS ============
    'Rajiv Chowk interchange', 'Kashmere Gate interchange',
    'Central Secretariat interchange', 'Mandi House interchange',
    'Botanical Garden interchange', 'Hauz Khas interchange',
    'Kirti Nagar interchange', 'Yamuna Bank interchange',
    'Kalkaji Mandir interchange', 'Janakpuri West interchange',
    'Delhi Metro interchange map', 'metro line change stations Delhi',

    // ============ NEARBY / PROXIMITY KEYWORDS ============
    'nearest metro station to me', 'closest metro station Delhi',
    'metro station near me Delhi NCR',
    'find nearest Delhi Metro station',
  ],
  alternates: {
    canonical: 'https://metronext.in/route-planner',
  },
  openGraph: {
    title: 'Delhi Metro Route Planner – Find Route Between Any Two Stations | MetroNext',
    description: 'Instantly find the fastest Delhi Metro route between any 2 stations. Get fare, travel time, stops, interchange details & line changes. 289+ stations covered.',
    url: 'https://metronext.in/route-planner',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Delhi Metro Route Planner - Find Route Between Stations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Route Planner 2026 | Find Route Between Any Two Stations',
    description: 'Plan Delhi Metro route instantly – fare, time, interchange & stops between any stations. Rajiv Chowk, Kashmere Gate, Dwarka, Noida & more.',
    images: ['/og-image.png'],
  },
};

// JSON-LD Structured Data for Google rich results
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // BreadcrumbList for navigation trail in Google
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
          name: 'Route Planner',
          item: 'https://metronext.in/route-planner',
        },
      ],
    },
    // WebApplication schema - shows as a tool in search
    {
      '@type': 'WebApplication',
      name: 'Delhi Metro Route Planner',
      url: 'https://metronext.in/route-planner',
      applicationCategory: 'TravelApplication',
      operatingSystem: 'Web',
      description: 'Find the fastest Delhi Metro route between any two stations with fare, travel time, interchange details, line changes, and number of stops.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      featureList: [
        'Route planning between 289+ stations',
        'Real-time fare calculation',
        'Travel time estimation',
        'Interchange station details',
        'Line change information',
        'Number of stops calculation',
        'All 10 metro lines supported',
        'Smart route suggestions',
      ],
      screenshot: 'https://metronext.in/og-image.png',
    },
    // HowTo schema for "how to find route" searches
    {
      '@type': 'HowTo',
      name: 'How to Find Delhi Metro Route Between Two Stations',
      description: 'Step-by-step guide to find the fastest Delhi Metro route between any two stations using MetroNext route planner.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Select Source Station',
          text: 'Open MetroNext Route Planner and select your starting metro station from the dropdown or type to search from 289+ stations.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Select Destination Station',
          text: 'Select your destination metro station. You can search by station name, line name, or nearby landmark.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'View Route Details',
          text: 'Get instant results showing the fastest route, fare (₹10-₹60), travel time, number of stops, interchange stations, and line changes.',
        },
      ],
      totalTime: 'PT30S',
    },
    // FAQPage for Delhi Metro route questions
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How to find Delhi Metro route between two stations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Use MetroNext Route Planner at metronext.in/route-planner. Select your source and destination stations to get the fastest route with fare, travel time, interchange details, and line changes instantly.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the metro route from Rajiv Chowk to Huda City Centre?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Take the Yellow Line directly from Rajiv Chowk to Huda City Centre. It is approximately 21 stations with no interchange needed. The journey takes about 45 minutes and costs around ₹40-50.',
          },
        },
        {
          '@type': 'Question',
          name: 'How to reach IGI Airport by Delhi Metro?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Take the Airport Express Orange Line from New Delhi Railway Station to IGI Airport Terminal 3. The journey takes only 20 minutes. You can also reach via Magenta Line to Terminal 1.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the route from Kashmere Gate to Botanical Garden?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Take the Yellow Line from Kashmere Gate to Rajiv Chowk, then change to Blue Line towards Noida. Travel to Botanical Garden station. The journey involves 1 interchange and takes approximately 50 minutes.',
          },
        },
        {
          '@type': 'Question',
          name: 'How many interchange stations are in Delhi Metro?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro has major interchange stations including Rajiv Chowk (Yellow-Blue), Kashmere Gate (Red-Yellow-Violet), Central Secretariat (Yellow-Violet), Mandi House (Blue-Violet), Hauz Khas (Yellow-Magenta), Botanical Garden (Blue-Aqua), and more.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the Delhi Metro fare between any two stations?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro fares range from ₹10 to ₹60 depending on the distance. Use MetroNext fare calculator to get exact fare between any two stations. Smart card users get a 10% discount on all fares.',
          },
        },
        {
          '@type': 'Question',
          name: 'How to go from New Delhi to Noida by metro?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'From New Delhi station, take Yellow Line to Rajiv Chowk, change to Blue Line towards Noida. Key Noida stations include Noida Sector 15, 16, 18, Botanical Garden, Golf Course, and Noida City Centre.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which is the fastest Delhi Metro route planner?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'MetroNext at metronext.in offers the fastest Delhi Metro route planner covering all 289+ stations across 10 lines. Get instant results with fare, travel time, interchange details, and smart route suggestions.',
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
      <RoutePlanner />
    </>
  );
}

