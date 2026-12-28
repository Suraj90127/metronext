// Tell Bing, Yandex, Seznam, Naver etc. about every URL in the live sitemap via IndexNow.
// Usage: node scripts/indexnow.mjs            (all URLs in sitemap.xml + sitemap-routes.xml)
//        node scripts/indexnow.mjs /blogs/x /route/a-to-b   (only these paths)
// The key file public/<KEY>.txt must already be live on the site.
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mydelhimetro.in').replace(/\/$/, '');
const KEY = 'e5ef99d06d4441c06fd3582a971e549d';

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`Key file ${SITE}/${KEY}.txt is not live yet. Deploy first.`);
  process.exit(1);
}

let urls = process.argv.slice(2).map(p => (p.startsWith('http') ? p : `${SITE}${p.startsWith('/') ? '' : '/'}${p}`));
if (!urls.length) {
  for (const sm of ['sitemap.xml', 'sitemap-routes.xml']) {
    const res = await fetch(`${SITE}/${sm}`);
    if (!res.ok) { console.log(`${sm}: HTTP ${res.status}, skipped`); continue; }
    urls.push(...[...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
  }
}

const host = new URL(SITE).host;
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log(`IndexNow: sent ${urlList.length} URLs -> HTTP ${res.status} ${res.status === 200 || res.status === 202 ? 'OK' : await res.text()}`);
}
