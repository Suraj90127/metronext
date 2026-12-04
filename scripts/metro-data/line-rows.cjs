// Extract ordered station rows (number, english, hindi, wiki url) from each line page's station tables.
const fs = require('fs');
const files = fs.readdirSync('.').filter(f => /^wiki_.*\.json$/.test(f));
const findMd = o => {
  if (typeof o === 'string' && o.length > 3000) return o;
  if (o && typeof o === 'object') for (const k in o) { const r = findMd(o[k]); if (r) return r; }
};
const out = {};
for (const fn of files) {
  const md = findMd(JSON.parse(fs.readFileSync(fn, 'utf8')));
  const tables = [];
  let cur = null;
  for (const line of md.split('\n')) {
    const m = line.match(/^\|\s*(\d+)\s*\|(.*)$/);
    if (!m) { if (cur && cur.length) { tables.push(cur); cur = null; } continue; }
    const cells = m[2].split('|').map(c => c.trim());
    const linkM = cells[0].match(/\[([^\]]+)\]\((https:\/\/en\.wikipedia\.org\/wiki\/[^\s)]+)/);
    const clean = s => s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\\\[\d+\\\]#cite[^ ]*/g, '').replace(/\*\*/g, '').replace(/\\/g, '').replace(/"[^"]*"\)/g, '').replace(/\)$/, '').trim();
    const name = clean(cells[0]).split('[')[0].trim();
    const hindi = clean(cells[1] || '');
    if (!cur) cur = [];
    cur.push({ n: +m[1], name, hindi, url: linkM ? linkM[2] : null, rest: cells.slice(2, 5).map(clean).join(' ; ').slice(0, 120) });
  }
  if (cur && cur.length) tables.push(cur);
  out[fn.replace(/^wiki_|\.json$/g, '')] = tables.filter(t => t.length > 2);
}
fs.writeFileSync('rows.json', JSON.stringify(out, null, 1));
for (const [k, t] of Object.entries(out)) console.log(k, t.map(x => x.length).join(','));
