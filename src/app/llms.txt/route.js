// /llms.txt — a plain-text map of the site for AI assistants and answer engines (llmstxt.org).
import { SITE_URL, SITE_NAME, POPULAR_STATION_IDS, popularPairs, routeSlug } from '../../lib/seo';
import { STATIONS, LINES } from '../../lib/metro/network';
import { POSTS } from '../../lib/blog/posts';
import { LINE_GUIDE_SLUG } from '../../lib/blog/lineGuides';
import { NETWORK_UPDATED } from '../../lib/blog/meta';
import { PLACES } from '../../lib/places';

export const dynamic = 'force-static';

export function GET() {
  const u = p => `${SITE_URL}${p}`;
  const guides = POSTS.filter(p => !Object.values(LINE_GUIDE_SLUG).includes(p.slug));
  const body = [
    `# ${SITE_NAME}`,
    '',
    `> Free Delhi Metro route finder and travel guide. For any two stations it gives the shortest route, line, platform number, train direction, interchange stations, every stop, travel time and fare (DMRC fares revised 25 Aug 2025). Covers DMRC lines, Airport Express, Noida Metro Aqua Line (with NMRC fares) and Rapid Metro Gurugram, plus the nearest metro station for popular places to visit (${Object.keys(STATIONS).length} stations in the route finder). Network data updated ${NETWORK_UPDATED}. Independent guide, not affiliated with DMRC.`,
    '',
    'Route pages follow the pattern ' + u('/route/{from-station-id}-to-{to-station-id}') + ' and station pages ' + u('/station/{station-id}') + '. Station ids are lowercase names with hyphens, e.g. rajiv-chowk, kashmere-gate, new-delhi.',
    '',
    '## Tools',
    `- [Route planner](${u('/route-planner')}): shortest and fewest-change routes between any two stations, with platform and interchange details`,
    `- [All stations](${u('/stations')}): station list with lines and interchanges`,
    `- [Delhi Metro map](${u('/delhi-metro-map')}): lines and network map`,
    `- [Fare calculator](${u('/delhi-metro-fare')}): fare slabs, Sunday/holiday fares and smart card discounts`,
    '',
    '## Guides',
    ...guides.map(p => `- [${p.title}](${u(`/blogs/${p.slug}`)}): ${p.description}`),
    '',
    '## Places to visit (nearest metro station)',
    `- [All places](${u('/places')})`,
    ...PLACES.map(p => `- [${p.name}](${u(`/places/${p.slug}`)}): nearest metro ${p.stations[0].station.name}`),
    '',
    '## Metro lines',
    ...Object.entries(LINE_GUIDE_SLUG).map(([line, slug]) => `- [${LINES[line]?.name || line}](${u(`/blogs/${slug}`)}): stations, interchanges, timings and platforms`),
    '',
    '## Major stations',
    ...POPULAR_STATION_IDS.filter(id => STATIONS[id]).map(id => `- [${STATIONS[id].name}](${u(`/station/${id}`)})`),
    '',
    '## Popular routes',
    ...popularPairs(30).map(([a, b]) => `- [${STATIONS[a].name} to ${STATIONS[b].name}](${u(`/route/${routeSlug(a, b)}`)})`),
    '',
    '## Optional',
    `- [About](${u('/about')})`,
    `- [Sitemap](${u('/sitemap.xml')})`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
