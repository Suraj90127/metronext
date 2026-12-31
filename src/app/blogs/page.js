import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock3, Landmark, Map, Route, Ticket, TrainFront } from 'lucide-react';
import { BLOG_CATEGORIES, POSTS, postsInCategory } from '../../lib/blog/posts';
import { NETWORK_UPDATED } from '../../lib/blog/meta';
import { SITE_NAME, SITE_URL } from '../../lib/seo';
import { LINES } from '../../lib/metro/network';

const title = 'Delhi Metro Blog 2026: Line Guides, Fares, Timings & Route Tips';
const description = `Delhi Metro guides updated for ${NETWORK_UPDATED}: every line with all stations and interchanges, fare chart, smart card tips, first and last train timings, airport routes and tourist places by metro.`;

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/blogs` },
  openGraph: { type: 'website', url: `${SITE_URL}/blogs`, title, description, siteName: SITE_NAME, images: ['/og-image.png?title=Delhi%20Metro%20Blog&tag=Guides'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png?title=Delhi%20Metro%20Blog&tag=Guides'] },
};

const ICONS = { 'route-guides': Route, 'metro-lines': TrainFront, 'fares-tickets': Ticket, 'travel-tips': Clock3, 'tourist-guide': Landmark };
const FEATURED = ['new-year-party-places-gurugram-delhi-noida-nearest-metro', 'delhi-metro-new-year-eve-31-december-timings', 'sarojini-nagar-lajpat-nagar-ina-market-by-metro', 'aiims-safdarjung-hospital-metro-station-guide', 'delhi-metro-fare-chart-2026'];

function PostCard({ post, large = false }) {
  const Icon = ICONS[post.category] || Map;
  return (
    <Link href={`/blogs/${post.slug}`} className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md sm:p-5">
      <span className="mb-3 flex items-center gap-2">
        {post.color
          ? <span className="h-2.5 w-10 rounded-full" style={{ backgroundColor: post.color }} aria-hidden="true" />
          : <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600"><Icon className="h-4 w-4" aria-hidden="true" /></span>}
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{BLOG_CATEGORIES.find(c => c.id === post.category)?.name}</span>
      </span>
      <span className={`font-bold leading-snug text-slate-900 group-hover:text-blue-700 ${large ? 'text-lg sm:text-xl' : 'text-base'}`}>{post.title}</span>
      {large && <span className="mt-2 line-clamp-3 text-sm text-slate-600">{post.description}</span>}
      <span className="mt-auto flex items-center justify-between pt-3 text-sm text-slate-500">
        <span>{post.readMinutes} min read</span>
        <span className="inline-flex items-center gap-1 font-semibold text-blue-700">Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
      </span>
    </Link>
  );
}

export default function BlogIndex() {
  const featured = FEATURED.map(s => POSTS.find(p => p.slug === s)).filter(Boolean);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/blogs#blog`,
        name: `${SITE_NAME} Blog`,
        url: `${SITE_URL}/blogs`,
        description,
        inLanguage: 'en-IN',
        publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
        blogPost: POSTS.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blogs/${p.slug}`, datePublished: p.date, dateModified: p.updated })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blogs` },
        ],
      },
    ],
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-b border-slate-100 bg-gradient-to-b from-sky-50 to-white">
        <div className="container mx-auto max-w-5xl px-4 pb-8 pt-6 md:pb-12 md:pt-12">
          <nav aria-label="Breadcrumb" className="mb-3 text-sm text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <span className="text-slate-700">Blog</span></nav>
          <h1 className="text-[26px] font-extrabold tracking-tight text-slate-900 sm:text-4xl">Delhi Metro Blog &amp; Travel Guides</h1>
          <p className="mt-2 max-w-2xl text-slate-600 sm:text-lg">Line guides, fares, timings and route tips, checked against the network as it runs in {NETWORK_UPDATED}.</p>
          <nav aria-label="Blog categories" className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {BLOG_CATEGORIES.map(c => (
              <a key={c.id} href={`#${c.id}`} className="shrink-0 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-sm hover:border-blue-300 hover:text-blue-700">
                {c.name} <span className="text-slate-400">{postsInCategory(c.id).length}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="container mx-auto max-w-5xl px-4 py-8 md:py-12">
        <section aria-labelledby="featured">
          <h2 id="featured" className="mb-4 text-xl font-bold text-slate-900 sm:text-2xl">Start here</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {featured.map(p => <li key={p.slug}><PostCard post={p} large /></li>)}
          </ul>
        </section>

        {BLOG_CATEGORIES.map(c => {
          const posts = postsInCategory(c.id);
          if (!posts.length) return null;
          return (
            <section key={c.id} id={c.id} className="mt-12 scroll-mt-24" aria-labelledby={`${c.id}-h`}>
              <h2 id={`${c.id}-h`} className="text-xl font-bold text-slate-900 sm:text-2xl">{c.name}</h2>
              <p className="mb-4 mt-1 text-slate-600">{c.description}</p>
              {c.id === 'metro-lines' && (
                <p className="mb-4 flex flex-wrap gap-1.5" aria-hidden="true">
                  {Object.values(LINES).map(l => <span key={l.name} className="h-2 w-8 rounded-full" style={{ backgroundColor: l.color }} />)}
                </p>
              )}
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map(p => <li key={p.slug}><PostCard post={p} /></li>)}
              </ul>
            </section>
          );
        })}

        <section className="mt-14 rounded-3xl bg-slate-900 p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">More Delhi Metro tools</h2>
          <ul className="mt-4 grid gap-2 text-[15px] sm:grid-cols-2">
            {[
              ['/route-planner', 'Route finder with platforms and interchanges'],
              ['/stations', 'All metro stations'],
              ['/delhi-metro-fare', 'Fare calculator'],
              ['/delhi-metro-map', 'Delhi Metro map'],
              ['/places/red-fort-delhi', 'Red Fort by metro'],
              ['/places/india-gate', 'India Gate by metro'],
              ['/places/qutub-minar', 'Qutub Minar by metro'],
              ['/smart-card', 'Smart card guide'],
            ].map(([href, label]) => (
              <li key={href}><Link href={href} className="inline-flex items-center gap-1.5 text-sky-200 hover:text-white hover:underline"><ArrowRight className="h-4 w-4" aria-hidden="true" />{label}</Link></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
