// Builds src/lib/metro/data.json from services.js + Wikipedia rows (Hindi names) + scraped station pages (coords, platforms).
const fs = require('fs');
const path = require('path');
const S = require('./services.cjs');
const rows = require('./rows.json');
const OUT = process.argv[2];

const norm = s => s.toLowerCase().replace(/<br>.*$/, '').replace(/\(.*?\)/g, '').replace(/metro station/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const slug = s => s.toLowerCase().replace(/\./g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Wikipedia row index: normalized english -> {hindi, url}
const wiki = new Map();
const rowLine = { Red_Line: 'red', Yellow_Line: 'yellow', Blue_Line: 'blue', Green_Line: 'green', Violet_Line: 'violet', Pink_Line: 'pink', Magenta_Line: 'magenta', Grey_Line: 'grey', Airport_Express: 'airport', Aqua: 'aqua', Rapid: 'rapid' };
for (const [file, tables] of Object.entries(rows)) for (const t of tables) for (const r of t) {
  const name = r.name.replace(/!$/, '').replace(/\*$/, '').replace(/_metro_station$/, '');
  const keys = [norm(name), norm(name.replace(/^Gurugram /, '')), norm(name.replace(/ Metro Station$/, ''))];
  for (const k of keys) {
    const list = wiki.get(k) || [];
    list.push({ hindi: r.hindi.replace(/<br>.*$/, '').replace(/\s*\($/, '').trim(), url: r.url, line: rowLine[file] });
    wiki.set(k, list);
  }
}
const manualHindi = {
  'Shaheed Sthal (New Bus Adda)': 'शहीद स्थल (न्यू बस अड्डा)', 'Mundka Industrial Area': 'मुण्डका इंडस्ट्रियल एरिया', 'Ghevra': 'घेवरा',
  'Pandit Shree Ram Sharma': 'पंडित श्री राम शर्मा', 'Bahadurgarh City': 'बहादुरगढ़ सिटी', 'Brigadier Hoshiyar Singh': 'ब्रिगेडियर होशियार सिंह',
  'Sant Surdas (Sihi)': 'संत सूरदास (सिही)', 'Raja Nahar Singh (Ballabhgarh)': 'राजा नाहर सिंह (बल्लभगढ़)', 'Delhi Cantt': 'दिल्ली कैंट',
  'IGI Airport (T3)': 'आईजीआई एयरपोर्ट (टी3)', 'Yashobhoomi Dwarka Sector 25': 'यशोभूमि द्वारका सेक्टर 25', 'Alpha 1': 'अल्फा 1', 'Delta 1': 'डेल्टा 1',
  'Sector 55-56': 'सेक्टर 55-56', 'Sector 54 Chowk': 'सेक्टर 54 चौक', 'Sector 53-54': 'सेक्टर 53-54', 'Sector 42-43': 'सेक्टर 42-43',
  'DLF Phase 1': 'डीएलएफ फेज 1', 'DLF Phase 2': 'डीएलएफ फेज 2', 'DLF Phase 3': 'डीएलएफ फेज 3', 'East Vinod Nagar - Mayur Vihar-II': 'ईस्ट विनोद नगर - मयूर विहार-II',
  'Terminal 1-IGI Airport': 'टर्मिनल 1 - आईजीआई एयरपोर्ट', 'R.K. Puram': 'आर के पुरम', 'Uttari Pitampura-Prashant Vihar': 'उत्तरी पीतमपुरा - प्रशांत विहार',
  'Sadar Bazar Cantonment': 'सदर बाज़ार छावनी', 'Dilli Haat - INA': 'दिल्ली हाट - आईएनए', 'Rohini Sector 18, 19': 'रोहिणी सेक्टर 18, 19',
};

// scraped station pages: name -> lines text
let scraped = {};
const stDir = path.join(__dirname, 'stations');
const urlList = require('./station_urls.json');
for (const u of urlList) {
  let url = u.url; if (/\(New_Bus_Adda$|\(Sihi$/.test(url)) url += ')_metro_station';
  const f = path.join(stDir, encodeURIComponent(url.split('/wiki/')[1]) + '.txt');
  if (fs.existsSync(f)) scraped[url] = fs.readFileSync(f, 'utf8');
}

const stations = {};
const nameToId = {};
function ensure(rawName, lineKey) {
  const [name, variant] = rawName.split('|');
  const key = variant ? `${name}|${variant}` : name;
  if (nameToId[key]) { const st = stations[nameToId[key]]; if (!st.lines.includes(lineKey)) st.lines.push(lineKey); return nameToId[key]; }
  let id = slug(name) + (variant ? `-${variant}` : '');
  const cands = wiki.get(norm(name)) || [];
  const w = cands.find(c => c.line === lineKey) || cands[0] || {};
  stations[id] = { id, name, hindi: manualHindi[name] || w.hindi || '', aliases: (S.aliases[name] || []).slice(), lines: [lineKey], wiki: w.url || null };
  nameToId[key] = id;
  return id;
}

const services = S.services.map(s => ({ ...s, stations: s.stations.map(n => ensure(n, s.line)) }));
for (const st of Object.values(stations)) {
  if (!st.hindi) console.warn('NO HINDI', st.name);
}

// ---- coordinates + platforms from scraped pages ----
const parseCoord = txt => {
  const m = txt.match(/(\d+(?:\.\d+)?)°\s*N[^\d]{0,12}(\d+(?:\.\d+)?)°\s*E/);
  if (m) return [+m[1], +m[2]];
  const d = txt.match(/(\d+)°(\d+)′(?:(\d+(?:\.\d+)?)″)?N\s*(\d+)°(\d+)′(?:(\d+(?:\.\d+)?)″)?E/);
  if (d) return [+d[1] + d[2] / 60 + (+d[3] || 0) / 3600, +d[4] + d[5] / 60 + (+d[6] || 0) / 3600];
  return null;
};
const linkText = s => s.replace(/\]\([^)]*\)/g, ']').replace(/"[^"]*"\)/g, '').replace(/[\[\]*_]/g, '');
// Parse "Platform-1 → X / Y", "Platforms 1, 3 → "-" Circular Line" (infobox) or layout rows "Platform 1 ... Towards → X".
const platformEntries = txt => {
  const out = [];
  const clean = linkText(txt);
  const nums = s => s.split(/\s*(?:,|&|and)\s*/).map(x => x.trim()).filter(x => /^\d+[A-Z]?$/.test(x));
  for (const m of clean.matchAll(/Platforms?[\s-]*(\d+[A-Z]?(?:\s*(?:,|&|and)\s*\d+[A-Z]?)*)\s*(?:→|←)\s*([^<|\n]+)/g)) {
    const circ = m[2].match(/"([+-])"\s*Circular/);
    out.push({ ps: nums(m[1]), to: circ ? '' : m[2], circular: circ ? circ[1] : null });
  }
  if (!out.length) {
    for (const line of clean.split('\n')) {
      const m = line.match(/Platforms?\s*(\d+[A-Z]?(?:\s*(?:,|&|and)\s*\d+[A-Z]?)*)[^|]*\|[^|]*?(?:Towards\s*(?:→|←)\s*([^<|]+)|"([+-])"\s*Circular)/i);
      if (m) out.push({ ps: nums(m[1]), to: m[2] || '', circular: m[3] || null });
    }
  }
  return out.map(e => ({
    ...e,
    to: e.circular ? [] : String(e.to).split(/\s*\/\s*|\s+or\s+|,\s*/).map(x => x.replace(/Next Station.*$/i, '').replace(/\(.*$/, '').trim()).filter(x => x && !/terminat/i.test(x)),
  }));
};
// Signage terminals that are not operational ends, per direction group, mapped to the operational end in that direction.
const futureTerminal = {
  'magenta-main': { 'inderlok': 'krishna-park-extension', 'ramakrishna ashram marg': 'krishna-park-extension', 'majlis park': 'krishna-park-extension', 'janakpuri west': 'krishna-park-extension', 'deepali chowk': 'krishna-park-extension', 'kalkaji mandir': 'botanical-garden' },
  'magenta-north': { 'inderlok': 'majlis-park', 'ramakrishna ashram marg': 'majlis-park', 'azadpur': 'majlis-park', 'krishna park extension': 'deepali-chowk', 'janakpuri west': 'deepali-chowk', 'botanical garden': 'deepali-chowk' },
  red: { 'dilshad garden': 'shaheed-sthal-new-bus-adda', 'shaheed sthal': 'shaheed-sthal-new-bus-adda', 'new bus adda': 'shaheed-sthal-new-bus-adda', 'narela': 'rithala', 'kundli': 'rithala', 'nathupur': 'rithala' },
  yellow: { 'huda city centre': 'millennium-city-centre-gurugram', 'jahangirpuri': 'samaypur-badli' },
  blue: { 'noida city centre': 'noida-electronic-city', 'dwarka': 'dwarka-sector-21' },
  green: { 'mundka': 'brigadier-hoshiyar-singh' },
  violet: { 'badarpur': 'raja-nahar-singh-ballabhgarh', 'badarpur border': 'raja-nahar-singh-ballabhgarh', 'escorts mujesar': 'raja-nahar-singh-ballabhgarh', 'raja nahar singh': 'raja-nahar-singh-ballabhgarh', 'ballabhgarh': 'raja-nahar-singh-ballabhgarh', 'central secretariat': 'kashmere-gate' },
  airport: { 'igi airport': 'igi-airport-t3', 'yashobhoomi dwarka sector 25': 'yashobhoomi-dwarka-sector-25', 'dwarka sector 21': 'dwarka-sector-21' },
  aqua: { 'depot': 'depot-station' },
};
// only the ends of the group's own services count as terminals (avoids matching other lines' terminals)
const groupTerminals = svcs => {
  const ids = new Set();
  for (const s of svcs) if (!s.circular) { ids.add(s.stations[0]); ids.add(s.stations[s.stations.length - 1]); }
  return ids;
};
const resolveTerminal = (txt, group, svcs) => {
  const n = norm(txt);
  for (const id of groupTerminals(svcs)) {
    const st = stations[id];
    if (norm(st.name) === n || st.aliases.some(a => norm(a) === n)) return id;
  }
  const ft = futureTerminal[group] || {};
  for (const [k, v] of Object.entries(ft)) if (n === norm(k)) return v;
  return null;
};

let coordCount = 0, platCount = 0;
const report = [];
for (const st of Object.values(stations)) {
  const txt = st.wiki && scraped[st.wiki] !== undefined ? scraped[st.wiki] : (st.wiki && scraped[st.wiki + ')_metro_station']);
  if (!txt) continue;
  const c = parseCoord(txt);
  if (c) { st.lat = +c[0].toFixed(5); st.lng = +c[1].toFixed(5); coordCount++; }
  st._platformsRaw = platformEntries(txt);
}

// direction groups: one platform map per service group
const groupOf = s => (s.line === 'pink' || s.line === 'magenta' || s.line === 'rapid') ? s.id : s.line;
const groupServices = {};
for (const s of services) (groupServices[groupOf(s)] ||= []).push(s);

const unresolved = [];
for (const st of Object.values(stations)) {
  const raw = st._platformsRaw || [];
  delete st._platformsRaw;
  if (!raw.length) continue;
  const plat = {};
  const add = (g, dir, ps) => {
    plat[g] ||= {};
    const cur = plat[g][dir] ? plat[g][dir].split('/') : [];
    for (const p of ps) if (!cur.includes(p)) cur.push(p);
    plat[g][dir] = cur.join('/');
  };
  for (const e of raw) {
    let used = false;
    if (e.circular) {
      const ring = services.find(s => s.id === 'pink-ring');
      if (ring.stations.includes(st.id)) { add('pink-ring', e.circular, e.ps); used = true; }
      continue;
    }
    for (const [g, svcs] of Object.entries(groupServices)) {
      if (!svcs.some(s => s.stations.includes(st.id))) continue;
      for (const t of e.to) {
        const tid = resolveTerminal(t, g, svcs);
        if (!tid) continue;
        for (const s of svcs) {
          const i = s.stations.indexOf(st.id), j = s.stations.indexOf(tid);
          if (i < 0 || j < 0 || i === j || s.circular) continue;
          add(g, j > i ? '+' : '-', e.ps);
          used = true;
        }
      }
    }
    if (!used && e.to.length) unresolved.push(st.name + ': P' + e.ps.join(',') + ' -> ' + e.to.join(' / '));
  }
  if (Object.keys(plat).length) { st.platforms = plat; platCount++; }
  report.push(st.name + ': ' + JSON.stringify(raw) + ' => ' + JSON.stringify(plat));
}
fs.writeFileSync(path.join(__dirname, 'unresolved.txt'), unresolved.join('\n'));

// walkways / transfer minutes to ids
const idOf = n => nameToId[n] || (() => { throw new Error('unknown ' + n); })();
const walkways = S.walkways.map(w => ({ a: idOf(w.a), b: idOf(w.b), minutes: w.minutes, note: w.note }));
const transferMinutes = Object.fromEntries(Object.entries(S.transferMinutes).map(([k, v]) => [idOf(k), v]));

const data = {
  version: '2026-12-04',
  note: 'Operational Delhi NCR metro network as of 4 Dec 2026 (DMRC incl. Airport Express, Noida Metro Aqua Line, Rapid Metro Gurugram). Sources: DMRC press releases, news reports of the 8 Mar 2026 Pink/Magenta openings and 2026 station renamings, Wikipedia station and line articles.',
  lines: S.lines,
  services: services.map(s => ({ id: s.id, line: s.line, group: groupOf(s), circular: !!s.circular, oneWay: !!s.oneWay, stations: s.stations })),
  stations,
  walkways,
  transferMinutes,
};
for (const st of Object.values(stations)) delete st.wiki;
fs.writeFileSync(OUT, [
  '// AUTO-GENERATED Delhi NCR metro network data. Regenerate with the data build script; do not edit by hand.',
  '// ' + data.note,
  'const data = ' + JSON.stringify(data, null, 1) + ';',
  'export default data;',
  '',
].join('\n'));
fs.writeFileSync(path.join(__dirname, 'platform_report.txt'), report.join('\n'));
console.log('stations', Object.keys(stations).length, 'coords', coordCount, 'platforms', platCount);
const missingC = Object.values(stations).filter(s => s.lat == null).map(s => s.name);
console.log('missing coords:', missingC.length, missingC.slice(0, 400).join(', '));
