// app/blogs/page.jsx
import React from 'react';
import BlogsClient from "./BlogsClient"

export const metadata = {
  title: 'Delhi Metro Blog | Routes, Lines, Stations, Timings & Tourist Guide',
  description: 'Explore Delhi Metro blog for all metro lines, routes, interchange guides, metro timings, fare & smart card tips, and tourist places accessible by Delhi Metro.',
  keywords: 'Delhi Metro, Delhi Metro route finder, Delhi Metro stations list, Delhi Metro lines, Delhi Metro timings, Delhi Metro fare, Delhi Metro map, Delhi Metro Red Line stations, Delhi Metro Blue Line stations, Delhi Metro Yellow Line route, Delhi Metro Pink Line stations, Delhi Metro Magenta Line route, Delhi Metro Violet Line stations, Delhi Metro Airport Express line, Delhi Metro route planner, best metro route in Delhi, Delhi Metro interchange stations, Rajiv Chowk interchange metro, Kashmere Gate metro interchange, tourist places in Delhi by metro, India Gate nearest metro station, Red Fort nearest metro station, Akshardham nearest metro station, Lotus Temple nearest metro station, Delhi tourist guide metro route, Noida metro route, Noida metro stations list, Gurgaon metro route, Delhi NCR metro map, Delhi metro for tourists, Delhi metro smart card benefits, Delhi metro token vs smart card, Delhi metro peak hours, Delhi metro travel tips, Delhi metro safety rules, Delhi metro blog, Delhi metro guide, DMRC updates, Delhi metro news, Delhi metro travel guide',
  openGraph: {
    title: 'Delhi Metro Blog | Routes, Lines, Stations, Timings & Tourist Guide',
    description: 'Explore Delhi Metro blog for all metro lines, routes, interchange guides, metro timings, fare & smart card tips, and tourist places accessible by Delhi Metro.',
    type: 'website',
    url: 'https://delhimetroguide.com/blogs',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Blog | Routes, Lines, Stations, Timings & Tourist Guide',
    description: 'Explore Delhi Metro blog for all metro lines, routes, interchange guides, metro timings, fare & smart card tips, and tourist places accessible by Delhi Metro.',
  },
  alternates: {
    canonical: 'https://delhimetroguide.com/blogs',
  },
};

export default function Page() {
  return <BlogsClient />;
}