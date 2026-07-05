import React from 'react';
import About from '../../components/AboutPage';

export const metadata = {
  title: 'About Delhi Metro - Network Information & Features | DMRC',
  description:
    'Learn about Delhi Metro network history, color-coded lines, total stations count, daily ridership details, technology, expansion, and core features.',
  keywords:
    'About Delhi Metro, DMRC information, Metro network details, Metro stations count, Metro lines, Metro history, Metro features, Delhi Metro app, Metro technology, Metro services, Metro mission, Metro team',
  openGraph: {
    title: 'About Delhi Metro - Network Information & Features | DMRC',
    description:
      'Learn about Delhi Metro network history, color-coded lines, total stations count, daily ridership details, technology, expansion, and core features.',
    type: 'website',
    url: 'https://mydelhimetro.in/about',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Delhi Metro - Network Information & Features | DMRC',
    description:
      'Learn about Delhi Metro network history, color-coded lines, total stations count, daily ridership details, technology, expansion, and core features.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/about',
  },
};


export default function Page() {
  return <About />;
}
