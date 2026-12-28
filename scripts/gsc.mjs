// Pull Search Console data (read-only) and save it to gsc/api/<date>/. Everything in gsc/ is gitignored.
// Two ways to sign in:
//   1. Your own Google account (preferred): put the OAuth "Desktop app" client JSON at gsc/oauth-client.json
//      and run `npm run gsc -- --login` once. It opens Google's consent page and saves gsc/oauth-token.json.
//   2. A service account: key at gsc/service-account.json, its email added as a Restricted user in Search Console.
//
//   npm run gsc                    -> last 28 days: queries, pages, dates, devices, countries, sitemaps
//   npm run gsc -- --days 90       -> a longer window
//   npm run gsc -- --inspect /blogs/some-post /route/a-to-b   -> index status of these URLs
import { createSign, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { exec } from 'node:child_process';

const ROOT = new URL('../', import.meta.url);
const file = name => new URL(`gsc/${name}`, ROOT);
const readJson = name => JSON.parse(readFileSync(file(name), 'utf8'));
const ORIGIN = 'https://mydelhimetro.in';
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';

const args = process.argv.slice(2);
const flag = name => args.includes(name);
const value = (name, fallback) => (flag(name) ? args[args.indexOf(name) + 1] : fallback);
const DAYS = Number(value('--days', 28));

const b64url = v => Buffer.from(typeof v === 'string' ? v : JSON.stringify(v)).toString('base64url');

function oauthClient() {
  const raw = readJson('oauth-client.json');
  return raw.installed || raw.web || raw;
}

async function tokenRequest(client, params) {
  const res = await fetch(client.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: client.client_id, client_secret: client.client_secret, ...params }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Token error: ${JSON.stringify(json)}`);
  return json;
}

// One-time sign-in with the user's own Google account (loopback redirect on localhost).
async function login() {
  const client = oauthClient();
  const state = randomBytes(16).toString('hex');
  const server = createServer();
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const redirect_uri = `http://127.0.0.1:${server.address().port}`;
  const authUrl = `${client.auth_uri || 'https://accounts.google.com/o/oauth2/auth'}?${new URLSearchParams({
    client_id: client.client_id, redirect_uri, response_type: 'code', scope: SCOPE, access_type: 'offline', prompt: 'consent', state,
  })}`;
  console.log('Opening Google sign-in in your browser. If it does not open, paste this link:\n\n' + authUrl + '\n');
  exec(process.platform === 'win32' ? `start "" "${authUrl}"` : `${process.platform === 'darwin' ? 'open' : 'xdg-open'} "${authUrl}"`);
  const code = await new Promise((resolve, reject) => {
    server.on('request', (req, res) => {
      const q = new URL(req.url, redirect_uri).searchParams;
      if (!q.get('code') && !q.get('error')) { res.writeHead(404).end(); return; }
      const ok = q.get('state') === state && q.get('code');
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
        .end(ok ? '<h2>Done. You can close this tab and go back to the terminal.</h2>' : `<h2>Sign-in failed: ${q.get('error') || 'state mismatch'}</h2>`);
      server.close();
      ok ? resolve(q.get('code')) : reject(new Error(q.get('error') || 'state mismatch'));
    });
  });
  const tokens = await tokenRequest(client, { grant_type: 'authorization_code', code, redirect_uri });
  if (!tokens.refresh_token) throw new Error('Google returned no refresh token; run --login again.');
  writeFileSync(file('oauth-token.json'), JSON.stringify({ refresh_token: tokens.refresh_token, created: new Date().toISOString() }, null, 2));
  console.log('Signed in. Saved gsc/oauth-token.json (gitignored). Now run: npm run gsc');
}

if (flag('--login')) {
  await login();
  process.exit(0);
}

async function accessToken() {
  if (existsSync(file('oauth-token.json'))) {
    const { refresh_token } = readJson('oauth-token.json');
    return (await tokenRequest(oauthClient(), { grant_type: 'refresh_token', refresh_token })).access_token;
  }
  if (!existsSync(file('service-account.json'))) throw new Error('No credentials: run `npm run gsc -- --login` (see the top of scripts/gsc.mjs).');
  const KEY = readJson('service-account.json');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64url({ alg: 'RS256', typ: 'JWT' })}.${b64url({ iss: KEY.client_email, scope: SCOPE, aud: KEY.token_uri, iat: now, exp: now + 3600 })}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(KEY.private_key, 'base64url');
  const res = await fetch(KEY.token_uri, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Token error: ${JSON.stringify(json)}`);
  return json.access_token;
}

const TOKEN = await accessToken();

async function api(path, body) {
  const url = path.startsWith('http') ? path : `https://www.googleapis.com/webmasters/v3/${path}`;
  const res = await fetch(url, {
    method: body ? 'POST' : 'GET',
    headers: { authorization: `Bearer ${TOKEN}`, ...(body && { 'content-type': 'application/json' }) },
    body: body && JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${path}: ${json.error?.message || JSON.stringify(json)}`);
  return json;
}

// Prefer the Domain property, which covers http/https and www.
const { siteEntry = [] } = await api('sites');
if (!siteEntry.length) {
  console.error('This account sees no Search Console properties. Sign in with the account that owns mydelhimetro.in (npm run gsc -- --login),\nor add the service account as a Restricted user in Search Console > Settings > Users and permissions.');
  process.exit(1);
}
const site = (siteEntry.find(s => s.siteUrl === 'sc-domain:mydelhimetro.in') || siteEntry[0]).siteUrl;
const enc = encodeURIComponent(site);

const iso = d => d.toISOString().slice(0, 10);
const end = new Date(Date.now() - 2 * 864e5); // final data lags ~2 days
const start = new Date(end.getTime() - (DAYS - 1) * 864e5);
const outDir = new URL(`gsc/api/${iso(new Date())}/`, ROOT);
mkdirSync(outDir, { recursive: true });

async function query(dimensions, rowLimit = 25000) {
  const rows = [];
  for (let startRow = 0; ; startRow += rowLimit) {
    const { rows: page = [] } = await api(`sites/${enc}/searchAnalytics/query`, {
      startDate: iso(start), endDate: iso(end), dimensions, rowLimit, startRow, type: 'web', dataState: 'all',
    });
    rows.push(...page.map(r => ({ ...Object.fromEntries(dimensions.map((d, i) => [d, r.keys[i]])), clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position })));
    if (page.length < rowLimit) return rows;
  }
}

function saveCsv(name, rows) {
  if (!rows.length) return;
  const cols = Object.keys(rows[0]);
  const cell = v => (typeof v === 'number' ? String(Math.round(v * 10000) / 10000) : `"${String(v).replace(/"/g, '""')}"`);
  writeFileSync(new URL(`${name}.csv`, outDir), [cols.join(','), ...rows.map(r => cols.map(c => cell(r[c])).join(','))].join('\n'));
}

const pct = v => `${(v * 100).toFixed(2)}%`;
const short = u => u.replace(ORIGIN, '') || '/';

if (flag('--inspect')) {
  const paths = args.slice(args.indexOf('--inspect') + 1).filter(a => !a.startsWith('--'));
  // Each call takes ~5 s, so run a few at once (quota: 600/min, 2,000/day per property).
  const results = new Array(paths.length);
  let next = 0, done = 0;
  async function worker() {
    while (next < paths.length) {
      const i = next++;
      const inspectionUrl = paths[i].startsWith('http') ? paths[i] : ORIGIN + paths[i];
      try {
        const { inspectionResult: r } = await api('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { inspectionUrl, siteUrl: site });
        const s = r.indexStatusResult || {};
        results[i] = { url: short(inspectionUrl), verdict: s.verdict, coverage: s.coverageState, lastCrawl: s.lastCrawlTime || '-', googleCanonical: s.googleCanonical ? short(s.googleCanonical) : '-' };
      } catch (e) {
        results[i] = { url: short(inspectionUrl), verdict: 'ERROR', coverage: e.message.slice(0, 80), lastCrawl: '-', googleCanonical: '-' };
      }
      if (++done % 25 === 0) process.stderr.write(`  ${done}/${paths.length} checked\n`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(6, paths.length) }, worker));
  const counts = {};
  for (const r of results) counts[r.coverage] = (counts[r.coverage] || 0) + 1;
  console.table(results.filter(r => r.coverage !== 'Submitted and indexed'));
  console.log('Summary:', counts);
  writeFileSync(new URL('inspect.json', outDir), JSON.stringify(results, null, 2));
  process.exit(0);
}

const [queries, pages, dates, devices, countries, pairs] = await Promise.all([
  query(['query']), query(['page']), query(['date']), query(['device']), query(['country']), query(['query', 'page']),
]);
const { sitemap = [] } = await api(`sites/${enc}/sitemaps`);

saveCsv('queries', queries);
saveCsv('pages', pages);
saveCsv('dates', dates);
saveCsv('devices', devices);
saveCsv('countries', countries);
saveCsv('query-page', pairs);
writeFileSync(new URL('sitemaps.json', outDir), JSON.stringify(sitemap, null, 2));

const total = dates.reduce((a, r) => ({ clicks: a.clicks + r.clicks, impressions: a.impressions + r.impressions }), { clicks: 0, impressions: 0 });
console.log(`Property: ${site}   ${iso(start)} → ${iso(end)} (${DAYS} days)`);
console.log(`Clicks ${total.clicks}   Impressions ${total.impressions}   CTR ${pct(total.clicks / total.impressions)}\n`);

console.log('Last 7 days:');
console.table(dates.slice(-7).map(r => ({ date: r.date, clicks: r.clicks, impressions: r.impressions, ctr: pct(r.ctr), pos: r.position.toFixed(1) })));

console.log('Top 15 queries by clicks:');
console.table([...queries].sort((a, b) => b.clicks - a.clicks).slice(0, 15).map(r => ({ query: r.query, clicks: r.clicks, impr: r.impressions, ctr: pct(r.ctr), pos: r.position.toFixed(1) })));

// Pages Google already shows on page 1 that almost nobody clicks: titles/descriptions to rewrite first.
console.log('CTR opportunities (position ≤ 10, low CTR, most impressions):');
console.table(pages.filter(r => r.position <= 10 && r.ctr < 0.02 && r.impressions >= 200).sort((a, b) => b.impressions - a.impressions).slice(0, 20)
  .map(r => ({ page: short(r.page), impr: r.impressions, clicks: r.clicks, ctr: pct(r.ctr), pos: r.position.toFixed(1) })));

// Queries just off page 1: small content improvements can push them up.
console.log('Striking distance (position 11–20):');
console.table(queries.filter(r => r.position > 10 && r.position <= 20).sort((a, b) => b.impressions - a.impressions).slice(0, 15)
  .map(r => ({ query: r.query, impr: r.impressions, pos: r.position.toFixed(1) })));

console.log('Sitemaps:');
console.table(sitemap.map(s => ({ path: s.path.replace(ORIGIN, ''), lastDownloaded: s.lastDownloaded, errors: s.errors, warnings: s.warnings, submitted: s.contents?.[0]?.submitted })));

console.log(`Saved CSVs to ${outDir.pathname.replace(/^\/([A-Z]:)/, '$1')}`);
