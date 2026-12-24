import { STATION_LIST, NETWORK_VERSION } from '../lib/metro/network';
import { SITE_URL, popularPairs, routeSlug } from '../lib/seo';
import { POSTS } from '../lib/blog/posts';
import { PLACES } from '../lib/places';

// Bump when page templates change (titles, descriptions, content), so Google re-crawls them sooner.
const PAGES_UPDATED = '2026-12-24';

export default function sitemap() {
  const networkDate = new Date(Math.max(new Date(NETWORK_VERSION), new Date(PAGES_UPDATED)));
  const page = (path, priority, changeFrequency = 'monthly', lastModified = networkDate) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority });

  const staticPages = [
    page('/', 1.0, 'daily'),
    page('/route-planner', 0.95, 'weekly'),
    page('/stations', 0.9, 'weekly'),
    page('/delhi-metro-fare', 0.9, 'monthly'),
    page('/delhi-metro-map', 0.9, 'monthly'),
    page('/network', 0.8),
    page('/blogs', 0.8, 'weekly', new Date(Math.max(...POSTS.map(p => new Date(p.updated))))),
    page('/smart-card', 0.6),
    page('/places', 0.8, 'weekly', new Date(PAGES_UPDATED)),
    page('/rajiv-chowk-metro-station', 0.7),
    page('/kashmere-gate-metro-station', 0.7),
    page('/new-delhi-metro-station', 0.7),
    page('/noida-city-centre-metro-station', 0.7),
    ...PLACES.map(p => page(`/places/${p.slug}`, 0.7, 'monthly', new Date(PAGES_UPDATED))),
    page('/about', 0.4, 'yearly'),
    page('/contact', 0.4, 'yearly'),
    page('/privacy-policy', 0.2, 'yearly'),
    page('/terms-and-conditions', 0.2, 'yearly'),
    page('/disclaimer', 0.2, 'yearly'),
  ];

  const stations = STATION_LIST.map(s => page(`/station/${s.id}`, s.lines.length > 1 ? 0.8 : 0.7, 'weekly'));
  const routes = popularPairs().map(([a, b]) => page(`/route/${routeSlug(a, b)}`, 0.6, 'weekly'));

  const posts = POSTS.map(p => page(`/blogs/${p.slug}`, 0.75, 'monthly', new Date(p.updated)));

  return [...staticPages, ...posts, ...stations, ...routes];
}
