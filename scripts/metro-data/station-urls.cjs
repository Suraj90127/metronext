const fs = require('fs');
const files = fs.readdirSync('.').filter(f => /^wiki_.*\.json$/.test(f));
const set = new Map();
const findMd = o => {
  if (typeof o === 'string' && o.length > 3000) return o;
  if (o && typeof o === 'object') for (const k in o) { const r = findMd(o[k]); if (r) return r; }
};
for (const fn of files) {
  const md = findMd(JSON.parse(fs.readFileSync(fn, 'utf8')));
  for (const line of md.split('\n')) {
    if (!/^\|\s*\d+\s*\|/.test(line)) continue;
    const c = line.split('|')[2] || '';
    const mm = c.match(/\[([^\]]+)\]\((https:\/\/en\.wikipedia\.org\/wiki\/[^\s)]+)/);
    if (mm && !set.has(mm[2])) set.set(mm[2], { name: mm[1].split('\\[')[0].trim(), file: fn });
  }
}
const arr = [...set].map(([url, v]) => ({ url, ...v }));
fs.writeFileSync('station_urls.json', JSON.stringify(arr, null, 1));
console.log(arr.length);
console.log(arr.filter(a => !/metro_station|station/i.test(a.url)).map(a => a.url).join('\n'));
