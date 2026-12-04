// Sequentially scrape Wikipedia station pages through Aident Firecrawl, keep only platform lines.
const fs = require('fs');
const { execFileSync } = require('child_process');
const urls = require('./station_urls.json');
const FUTURE = new Set(['Rohini Sector 25','Rohini Sector 26','Rohini Sector 31','Rohini Sector 28','Rohini Sector 29,30','Rohini Sector 35','Barwala','Rohini Sector 34','Bawana Industrial Area-1 Sector 3,4','Bawana Industrial Area-1 Sector 1,2','Narela Sector G-8','Narela Sector G-7','Narela Sector G-6','Narela Depot','Narela Anaj Mandi','Narela Sector A-7','Narela Sector A-1','Narela Sector A-4','Narela Sector A-5','Kundli','Nathupur','Daya Basti','Sarai Rohilla','Ajmal Khan Park','Jhandewalan Mandir','Nabi Karim','Delhi Sachivalaya–I.G. Stadium','Bharat Mandapam','Baroda House','War Memorial–High Court','India Gate','CCS Building','Yuge Yugeen Bharat','Sadar Bazar','Ghanta Ghar','Nanak Piao–Derawal Nagar','Ashok Vihar','Pushpanjali','Mangolpur Kalan–West Enclave','Mangolpuri','Paschim Vihar','Keshopur','Greater Noida West Sector 4','Noida Sector 123','Noida Sector 122','Noida Sector 70']);
fs.mkdirSync('stations', { recursive: true });
const out = {};
let i = 0;
for (const u of urls) {
  i++;
  if (FUTURE.has(u.name)) continue;
  let url = u.url;
  if (/\(New_Bus_Adda$|\(Sihi$/.test(url)) url += ')_metro_station';
  const key = url.split('/wiki/')[1];
  const cache = `stations/${encodeURIComponent(key)}.txt`;
  let lines;
  if (fs.existsSync(cache)) lines = fs.readFileSync(cache, 'utf8');
  else {
    try {
      const raw = execFileSync('bash', ['-c', 'aident capabilities execute --name composio:firecrawl_tools:firecrawl_scrape --input "$INPUT" --json'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, env: { ...process.env, INPUT: JSON.stringify({ url, formats: ['markdown'], onlyMainContent: true }) } });
      const d = JSON.parse(raw);
      const find = o => { if (typeof o === 'string' && o.length > 1500) return o; if (o && typeof o === 'object') for (const k in o) { const r = find(o[k]); if (r) return r; } };
      const md = find(d) || '';
      if (!md) throw new Error(raw.slice(0,300));
      lines = md.split('\n').filter(l => /Platform|Towards|towards|°N|°E|Coordinates/.test(l)).join('\n');
      fs.writeFileSync(cache, lines);
    } catch (e) { lines = 'ERROR ' + String(e.message).slice(0, 200); }
  }
  out[u.name] = { url, file: u.file, lines };
  console.log(i, u.name, lines.length);
}
fs.writeFileSync('platforms_raw.json', JSON.stringify(out, null, 1));
console.log('DONE');
