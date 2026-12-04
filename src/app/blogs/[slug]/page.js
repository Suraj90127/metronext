import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendarDays, ChevronRight, Clock3, ListOrdered, UserRound } from 'lucide-react';
import BlogBody from '../../../components/blog/BlogBody';
import JourneyPlanner from '../../../components/journey/JourneyPlanner';
import { BLOG_CATEGORIES, POSTS, POST_BY_SLUG, headings, relatedPosts } from '../../../lib/blog/posts';
import { BLOG_AUTHOR } from '../../../lib/blog/meta';
import { SITE_NAME, SITE_URL } from '../../../lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map(p => ({ slug: p.slug }));
}

const ogImage = post => `/og-image.png?title=${encodeURIComponent(post.shortTitle || post.title)}&tag=${encodeURIComponent(BLOG_CATEGORIES.find(c => c.id === post.category)?.name || 'Guide')}`;

export function generateMetadata({ params }) {
  const post = POST_BY_SLUG[params.slug];
  if (!post) return {};
  const url = `${SITE_URL}/blogs/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    authors: [{ name: BLOG_AUTHOR.name, url: `${SITE_URL}${BLOG_AUTHOR.url}` }],
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.description,
      siteName: SITE_NAME,
      publishedTime: post.date,
      modifiedTime: post.updated,
      section: BLOG_CATEGORIES.find(c => c.id === post.category)?.name,
      tags: post.tags,
      images: [{ url: ogImage(post), width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [ogImage(post)] },
  };
}

const fmt = iso => new Date(`${iso}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default function BlogPostPage({ params }) {
  const post = POST_BY_SLUG[params.slug];
  if (!post) notFound();
  const url = `${SITE_URL}/blogs/${post.slug}`;
  const category = BLOG_CATEGORIES.find(c => c.id === post.category);
  const toc = headings(post);
  const related = relatedPosts(post);
  const plain = s => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        image: `${SITE_URL}${ogImage(post)}`,
        datePublished: post.date,
        dateModified: post.updated,
        inLanguage: 'en-IN',
        articleSection: category?.name,
        keywords: post.tags.join(', '),
        author: { '@type': 'Organization', name: BLOG_AUTHOR.name, url: `${SITE_URL}${BLOG_AUTHOR.url}` },
        publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/`, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png` } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blogs` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
      ...(post.faq?.length ? [{
        '@type': 'FAQPage',
        mainEntity: post.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
      }] : []),
    ],
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-slate-100 bg-gradient-to-b from-sky-50 to-white">
        <div className="container mx-auto max-w-3xl px-4 pb-8 pt-6 md:pt-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-slate-500">
            <Link href="/" className="hover:text-slate-800">Home</Link><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/blogs" className="hover:text-slate-800">Blog</Link><ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href={`/blogs#${post.category}`} className="hover:text-slate-800">{category?.name}</Link>
          </nav>
          {post.color && <span className="mb-3 block h-1.5 w-16 rounded-full" style={{ backgroundColor: post.color }} aria-hidden="true" />}
          <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">{post.description}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><UserRound className="h-4 w-4" aria-hidden="true" /><Link href={BLOG_AUTHOR.url} className="hover:underline">{BLOG_AUTHOR.name}</Link></span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden="true" />Updated <time dateTime={post.updated}>{fmt(post.updated)}</time></span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" aria-hidden="true" />{post.readMinutes} min read</span>
          </p>
        </div>
      </header>

      <div className="container mx-auto max-w-3xl px-4 py-6 md:py-10">
        {toc.length > 2 && (
          <nav aria-label="On this page" className="mb-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500"><ListOrdered className="h-4 w-4" aria-hidden="true" />On this page</p>
            <ol className="space-y-1.5 text-[15px]">
              {toc.map(h => <li key={h.id}><a href={`#${h.id}`} className="text-slate-700 hover:text-blue-700 hover:underline">{h.text}</a></li>)}
            </ol>
          </nav>
        )}

        <article>
          <BlogBody blocks={post.body} />

          {post.faq?.length > 0 && (
            <section className="mt-12">
              <h2 id="faq" className="mb-4 text-xl font-bold text-slate-900 sm:text-2xl">Frequently asked questions</h2>
              <div className="space-y-3">
                {post.faq.map(f => (
                  <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-4 open:bg-slate-50">
                    <summary className="cursor-pointer list-none font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                      <span className="flex items-start justify-between gap-3">{f.q}<ChevronRight className="mt-1 h-4 w-4 shrink-0 transition-transform group-open:rotate-90" aria-hidden="true" /></span>
                    </summary>
                    <p className="mt-2 text-slate-700">{plain(f.a)}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        <section className="mt-12 rounded-3xl bg-slate-50 p-3 sm:p-5">
          <h2 className="mb-3 px-1 text-xl font-bold text-slate-900">Find your metro route</h2>
          <JourneyPlanner heading={null} compact />
        </section>

        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Related guides</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {related.map(p => (
              <li key={p.slug}>
                <Link href={`/blogs/${p.slug}`} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow">
                  {p.color && <span className="mb-2 h-1 w-10 rounded-full" style={{ backgroundColor: p.color }} aria-hidden="true" />}
                  <span className="font-semibold text-slate-900">{p.title}</span>
                  <span className="mt-1 text-sm text-slate-500">{p.readMinutes} min read</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
