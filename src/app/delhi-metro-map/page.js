import React from 'react';
import MetroMap from '../../components/MetroMapPage';

export const metadata = {
  title: 'Delhi Metro Map 2026: All Lines & Stations',
  description: 'Delhi Metro Map 2026 – View HD interactive metro map with all 300+ stations, 12 metro lines, interchange points & route connections. Download printable Delhi Metro map PDF. Covers Red, Yellow, Blue, Green, Violet, Pink, Magenta, Airport Express Orange, Grey & Aqua Lines. Delhi-NCR metro network map including Noida, Gurgaon, Faridabad & Ghaziabad.',
  keywords: [
    // ============ PRIMARY MAP KEYWORDS (HIGHEST VOLUME) ============
    'Delhi Metro map', 'delhi metro map', 'Delhi Metro map 2026',
    'Delhi Metro route map', 'Delhi Metro network map',
    'Delhi Metro map HD', 'DMRC map', 'Delhi Metro full map',
    'Delhi Metro interactive map', 'Delhi Metro current map',
    'Delhi Metro new map', 'Delhi Metro updated map',

    // ============ MAP DOWNLOAD / PDF ============
    'Delhi Metro map PDF', 'Delhi Metro map PDF download',
    'Delhi Metro map PDF 2026', 'DMRC map PDF download',
    'Delhi Metro map download', 'Delhi Metro map printable',
    'Delhi Metro map print', 'download Delhi Metro route map',
    'Delhi Metro map high resolution', 'Delhi Metro map image',
    'Delhi Metro map picture', 'Delhi Metro map photo',

    // ============ INTERACTIVE MAP ============
    'Delhi Metro interactive map', 'Delhi Metro online map',
    'Delhi Metro digital map', 'Delhi Metro live map',
    'Delhi Metro map with stations', 'Delhi Metro map with routes',
    'Delhi Metro map zoomable', 'Delhi Metro map clickable',

    // ============ MAP WITH DISTANCE ============
    'Delhi Metro map with distance', 'Delhi Metro distance map',
    'Delhi Metro km map', 'Delhi Metro station distance map',
    'Delhi Metro map with distance between stations',

    // ============ LINE-WISE MAP KEYWORDS ============
    'Delhi Metro line map', 'Delhi Metro Yellow Line map',
    'Delhi Metro Blue Line map', 'Delhi Metro Red Line map',
    'Delhi Metro Pink Line map', 'Delhi Metro Magenta Line map',
    'Delhi Metro Violet Line map', 'Delhi Metro Green Line map',
    'Delhi Metro Orange Line map', 'Delhi Airport metro map',
    'Delhi Metro Grey Line map', 'Delhi Metro Aqua Line map',
    'Delhi map with metro lines', 'all Delhi Metro lines map',

    // ============ REGION-WISE MAP KEYWORDS ============
    'Delhi-NCR metro map', 'Delhi Noida metro map',
    'Gurgaon metro map', 'Delhi NCR metro network map',
    'Noida metro map', 'Faridabad metro map',
    'Ghaziabad metro map', 'East Delhi metro map',
    'South Delhi metro map', 'North Delhi metro map',
    'West Delhi metro map', 'Central Delhi metro map',
    'New Delhi metro map', 'Old Delhi metro map',

    // ============ STATION MAP KEYWORDS ============
    'Delhi Metro stations map', 'Delhi Metro all stations map',
    'Delhi Metro station list with map',
    'Delhi Metro interchange map', 'Delhi Metro junction map',
    'Rajiv Chowk metro map', 'Kashmere Gate metro map',
    'Central Secretariat metro map', 'Hauz Khas metro map',

    // ============ PHASE & EXPANSION MAP ============
    'Delhi Metro Phase 4 map', 'Delhi Metro expansion map',
    'Delhi Metro upcoming lines map', 'Delhi Metro new lines map 2026',
    'Delhi Metro future map', 'Delhi Metro proposed lines map',
    'DMRC Phase 4 route map', 'Delhi Metro construction map',

    // ============ TOURIST / NAVIGATION MAP ============
    'Delhi tourist map metro', 'Delhi Metro map for tourists',
    'Delhi city map with metro', 'Delhi road map with metro',
    'Delhi map with metro stations', 'Delhi map metro overlay',
    'Delhi sightseeing metro map', 'Delhi tourist metro guide map',

    // ============ COMPARISON / OTHER METRO MAPS ============
    'DMRC network map', 'DMRC route map 2026',
    'Delhi Metro chart', 'Delhi Metro diagram',
    'Delhi Metro map KML', 'Delhi Metro map Google Maps',

    // ============ LONG-TAIL / AI-SEARCH KEYWORDS ============
    'latest Delhi Metro map 2026', 'updated Delhi Metro map',
    'complete Delhi Metro map with all stations',
    'Delhi Metro map with all lines and stations',
    'how to read Delhi Metro map', 'Delhi Metro map guide',
    'Delhi Metro map explained', 'Delhi Metro map for beginners',
    'best Delhi Metro map app', 'Delhi Metro map online free',
    'Delhi Metro route map with station names',
    'full Delhi Metro network map 2026',
    'Delhi Metro map showing all interchange stations',
    'Delhi Metro color coded map',
    'where to download Delhi Metro map',
  ],
  alternates: {
    canonical: 'https://mydelhimetro.in/delhi-metro-map',
  },
  openGraph: {
    title: 'Delhi Metro Map 2026 HD | Interactive Route Map with All Lines & Stations | MyDelhi Metro',
    description: 'View HD interactive Delhi Metro map with all 300+ stations, 12 lines, interchange points. Download printable PDF. Delhi-NCR full network map covering Noida, Gurgaon & Faridabad.',
    url: 'https://mydelhimetro.in/delhi-metro-map',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Delhi Metro Map 2026 HD - All Lines and Stations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Map 2026 HD | Interactive Map with All Lines & Stations',
    description: 'HD interactive Delhi Metro map – All 300+ stations, 12 lines, interchange points & PDF download. Navigate Delhi-NCR metro easily.',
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
          item: 'https://mydelhimetro.in/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Delhi Metro Map',
          item: 'https://mydelhimetro.in/delhi-metro-map',
        },
      ],
    },
    // WebPage schema for map page
    {
      '@type': 'WebPage',
      name: 'Delhi Metro Map 2026 - Interactive HD Route Map',
      url: 'https://mydelhimetro.in/delhi-metro-map',
      description: 'Complete Delhi Metro map with all lines, stations, interchange points, and route connections. Interactive, HD, and downloadable.',
      isPartOf: { '@id': 'https://mydelhimetro.in/#website' },
      about: {
        '@type': 'Map',
        mapType: 'TransitMap',
        name: 'Delhi Metro Network Map 2026',
        description: 'Interactive Delhi Metro network map showing all 12 lines, 300+ stations, interchange points, and route connections across Delhi-NCR.',
      },
    },
    // ImageObject for map image SEO
    {
      '@type': 'ImageObject',
      name: 'Delhi Metro Map 2026 HD',
      description: 'High-resolution Delhi Metro network map showing all metro lines - Red, Yellow, Blue, Green, Violet, Pink, Magenta, Orange Airport Express, Grey, Aqua and Rapid Metro lines with all 289+ stations and interchange points.',
      contentUrl: 'https://mydelhimetro.in/og-image.png',
      creditText: 'MyDelhi Metro',
      creator: { '@type': 'Organization', name: 'MyDelhi Metro' },
      copyrightNotice: 'MyDelhi Metro 2026',
    },
    // FAQPage for map-related questions
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How many lines are on the Delhi Metro map?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Delhi NCR metro map has 12 operational lines: Red, Yellow, Blue, Green, Violet, Pink, Magenta, Grey, Airport Express (Orange), Noida Metro Aqua Line and Rapid Metro Gurugram. Together they cover about 303 stations and 416 km across Delhi-NCR including Noida, Gurgaon, Faridabad, and Ghaziabad.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where can I download Delhi Metro map PDF?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can view and download the latest Delhi Metro map in HD at mydelhimetro.in/delhi-metro-map. The interactive map shows all lines, stations, interchange points, and is available in high-resolution format suitable for printing.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the latest Delhi Metro map 2026?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The latest Delhi Metro map 2026 includes all operational lines and stations, including Phase 3 extensions and Phase 4 approved corridors. It covers the complete Delhi-NCR metro network with Yellow, Blue, Red, Green, Violet, Pink, Magenta, Orange, Grey, and Aqua Lines.',
          },
        },
        {
          '@type': 'Question',
          name: 'How to read Delhi Metro map?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Delhi Metro map uses color coding for each line: Red, Yellow, Blue, Green, Violet/Purple, Pink, Magenta, Orange, Grey, and Aqua/Cyan. Interchange stations where you can switch lines are marked with circles connecting two or more colored lines. Station names are labeled along each line.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are the major interchange stations on Delhi Metro map?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Major interchange stations on Delhi Metro map include: Rajiv Chowk (Yellow-Blue), Kashmere Gate (Red-Yellow-Violet), Central Secretariat (Yellow-Violet), Mandi House (Blue-Violet), Hauz Khas (Yellow-Magenta), Botanical Garden (Blue-Aqua), Kalkaji Mandir (Violet-Magenta), Janakpuri West (Blue-Magenta), Kirti Nagar (Blue-Green), and Azadpur (Yellow-Pink).',
          },
        },
        {
          '@type': 'Question',
          name: 'Does the Delhi Metro map cover Noida and Gurgaon?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, the Delhi Metro map covers the entire NCR region. Blue Line extends to Noida City Centre and Noida Electronic City. Yellow Line reaches Huda City Centre in Gurgaon. Aqua Line covers Greater Noida. Violet Line extends to Raja Nahar Singh in Faridabad.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is there a Delhi Metro Phase 4 map available?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Several Phase 4 sections are already open: the Majlis Park–Maujpur-Babarpur section completed the Pink Line ring on 8 March 2026, and the Magenta Line has been extended to Majlis Park. Other Phase 4 corridors, such as Aerocity–Tughlakabad (Golden Line), are still under construction. The route finder always uses the network as it runs today.',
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
      <MetroMap />
    </>
  );
}

