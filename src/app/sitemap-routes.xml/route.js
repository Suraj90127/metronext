// /sitemap-routes.xml: long-tail route pages (one busy station at either end), about 21,800 URLs.
// Kept separate from /sitemap.xml so its indexing can be watched on its own in Search Console.
import { SITE_URL, longTailPairs, routeSlug } from '../../lib/seo';
import { NETWORK_VERSION } from '../../lib/metro/network';

export const dynamic = 'force-static';

// Bump when the route page template changes, so Google re-crawls these pages sooner.
const ROUTES_UPDATED = '2026-12-28';

export function GET() {
  const lastmod = new Date(Math.max(new Date(NETWORK_VERSION), new Date(ROUTES_UPDATED))).toISOString();
  const urls = longTailPairs().map(([a, b]) => `<url><loc>${SITE_URL}/route/${routeSlug(a, b)}</loc><lastmod>${lastmod}</lastmod><changefreq>monthly</changefreq><priority>0.5</priority></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
}
