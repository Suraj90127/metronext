// Places people visit in Delhi NCR and the metro stations that serve them. Station ids come from the network
// data; coordinates are approximate (landmark centre) and only used for straight-line distances, so the
// nearest station shown is always one we actually route to.
import { LINES, STATIONS } from './metro/network.js';

export const PLACE_AREAS = ['Delhi', 'Noida', 'Greater Noida', 'Gurugram'];
export const PLACE_CATEGORIES = { monument: 'Monument', temple: 'Temple', market: 'Market', mall: 'Mall', park: 'Park & garden', venue: 'Venue' };

// closed: weekly closing day (only where it is long-standing and well known); blurb: one neutral line.
const RAW = [
  { slug: 'india-gate', name: 'India Gate', hindi: 'इंडिया गेट', area: 'Delhi', category: 'monument', lat: 28.6129, lng: 77.2295, stations: ['central-secretariat', 'khan-market', 'supreme-court'], blurb: 'War memorial at the east end of Kartavya Path, open all day; busiest in the evening.' },
  { slug: 'red-fort-delhi', name: 'Red Fort (Lal Qila)', hindi: 'लाल क़िला', area: 'Delhi', category: 'monument', lat: 28.6562, lng: 77.241, stations: ['lal-qila', 'chandni-chowk', 'jama-masjid'], closed: 'Monday', blurb: 'Mughal fort and UNESCO World Heritage Site in Old Delhi.' },
  { slug: 'qutub-minar', name: 'Qutub Minar', hindi: 'क़ुतुब मीनार', area: 'Delhi', category: 'monument', lat: 28.5245, lng: 77.1855, stations: ['qutab-minar', 'saket'], blurb: 'UNESCO World Heritage minaret in Mehrauli, South Delhi.' },
  { slug: 'lotus-temple', name: 'Lotus Temple', hindi: 'लोटस टेम्पल', area: 'Delhi', category: 'temple', lat: 28.5535, lng: 77.2588, stations: ['kalkaji-mandir', 'nehru-place'], closed: 'Monday', blurb: 'Bahá\'í House of Worship shaped like a lotus, open to people of all faiths.' },
  { slug: 'akshardham-temple', name: 'Akshardham Temple', hindi: 'अक्षरधाम मंदिर', area: 'Delhi', category: 'temple', lat: 28.6127, lng: 77.2773, stations: ['akshardham'], closed: 'Monday', blurb: 'Large Swaminarayan temple complex on the Yamuna bank, East Delhi.' },
  { slug: 'humayuns-tomb', name: "Humayun's Tomb", hindi: 'हुमायूँ का मक़बरा', area: 'Delhi', category: 'monument', lat: 28.5933, lng: 77.2507, stations: ['jangpura', 'jawaharlal-nehru-stadium', 'sarai-kale-khan-nizamuddin'], blurb: 'Mughal garden tomb and UNESCO World Heritage Site near Nizamuddin.' },
  { slug: 'chandni-chowk-market', name: 'Chandni Chowk', hindi: 'चाँदनी चौक', area: 'Delhi', category: 'market', lat: 28.6506, lng: 77.2303, stations: ['chandni-chowk', 'lal-qila', 'chawri-bazar'], closed: 'Sunday (most shops)', blurb: 'Old Delhi\'s main bazaar, famous for street food, fabrics and wholesale markets.' },
  { slug: 'jama-masjid', name: 'Jama Masjid', hindi: 'जामा मस्जिद', area: 'Delhi', category: 'monument', lat: 28.6507, lng: 77.2334, stations: ['jama-masjid', 'chawri-bazar', 'chandni-chowk'], blurb: 'One of India\'s largest mosques, in Old Delhi; visitors avoid prayer times.' },
  { slug: 'connaught-place', name: 'Connaught Place (CP)', hindi: 'कनॉट प्लेस', area: 'Delhi', category: 'market', lat: 28.6315, lng: 77.2167, stations: ['rajiv-chowk', 'barakhamba-road', 'janpath', 'patel-chowk'], blurb: 'Central Delhi\'s circular shopping and dining district above Rajiv Chowk.' },
  { slug: 'rashtrapati-bhavan', name: 'Rashtrapati Bhavan', hindi: 'राष्ट्रपति भवन', area: 'Delhi', category: 'monument', lat: 28.6143, lng: 77.1994, stations: ['central-secretariat', 'lok-kalyan-marg'], blurb: 'The President\'s residence at the west end of Kartavya Path; tours need advance booking.' },
  { slug: 'lodhi-garden', name: 'Lodhi Garden', hindi: 'लोधी गार्डन', area: 'Delhi', category: 'park', lat: 28.5931, lng: 77.2197, stations: ['jor-bagh', 'khan-market'], blurb: 'Park with 15th-century tombs, popular for morning walks.' },
  { slug: 'hauz-khas-village', name: 'Hauz Khas Village', hindi: 'हौज़ ख़ास विलेज', area: 'Delhi', category: 'market', lat: 28.5535, lng: 77.194, stations: ['hauz-khas', 'green-park'], blurb: 'Lakeside ruins, cafés and boutiques in South Delhi.' },
  { slug: 'dilli-haat-ina', name: 'Dilli Haat INA', hindi: 'दिल्ली हाट', area: 'Delhi', category: 'market', lat: 28.5733, lng: 77.2079, stations: ['dilli-haat-ina'], blurb: 'Open-air crafts bazaar and food court from every Indian state.' },
  { slug: 'raj-ghat', name: 'Raj Ghat', hindi: 'राजघाट', area: 'Delhi', category: 'monument', lat: 28.6406, lng: 77.2495, stations: ['delhi-gate', 'ito'], blurb: 'Memorial to Mahatma Gandhi on the Ring Road.' },
  { slug: 'delhi-zoo', name: 'National Zoological Park (Delhi Zoo)', hindi: 'चिड़ियाघर', area: 'Delhi', category: 'park', lat: 28.603, lng: 77.2464, stations: ['supreme-court', 'jawaharlal-nehru-stadium'], closed: 'Friday', blurb: 'Delhi\'s zoo, next to Purana Qila.' },
  { slug: 'purana-qila', name: 'Purana Qila', hindi: 'पुराना क़िला', area: 'Delhi', category: 'monument', lat: 28.6096, lng: 77.2437, stations: ['supreme-court'], blurb: 'The Old Fort, with a boating lake, opposite Pragati Maidan.' },
  { slug: 'bharat-mandapam', name: 'Bharat Mandapam (Pragati Maidan)', hindi: 'भारत मंडपम', area: 'Delhi', category: 'venue', lat: 28.618, lng: 77.244, stations: ['supreme-court'], blurb: 'Convention and exhibition centre at Pragati Maidan, home of the trade and book fairs.' },
  { slug: 'kalkaji-mandir', name: 'Kalkaji Mandir', hindi: 'कालकाजी मंदिर', area: 'Delhi', category: 'temple', lat: 28.5497, lng: 77.2584, stations: ['kalkaji-mandir'], blurb: 'Ancient Kali temple in South Delhi, crowded during Navratri.' },
  { slug: 'chhatarpur-temple', name: 'Chhatarpur Temple', hindi: 'छतरपुर मंदिर', area: 'Delhi', category: 'temple', lat: 28.4993, lng: 77.1838, stations: ['chhatarpur'], blurb: 'Large marble temple complex dedicated to Katyayani, South Delhi.' },
  { slug: 'jantar-mantar', name: 'Jantar Mantar', hindi: 'जंतर मंतर', area: 'Delhi', category: 'monument', lat: 28.6271, lng: 77.2166, stations: ['patel-chowk', 'rajiv-chowk', 'janpath'], blurb: '18th-century astronomical observatory near Connaught Place.' },
  { slug: 'agrasen-ki-baoli', name: 'Agrasen ki Baoli', hindi: 'अग्रसेन की बावली', area: 'Delhi', category: 'monument', lat: 28.6262, lng: 77.225, stations: ['barakhamba-road', 'janpath'], blurb: 'Historic stepwell hidden off Hailey Road near CP.' },
  { slug: 'safdarjung-tomb', name: "Safdarjung's Tomb", hindi: 'सफ़दरजंग का मक़बरा', area: 'Delhi', category: 'monument', lat: 28.5893, lng: 77.2106, stations: ['jor-bagh'], blurb: 'The last great Mughal garden tomb, on Aurobindo Marg.' },
  { slug: 'national-museum', name: 'National Museum', hindi: 'राष्ट्रीय संग्रहालय', area: 'Delhi', category: 'monument', lat: 28.6119, lng: 77.2194, stations: ['central-secretariat', 'khan-market'], closed: 'Monday', blurb: 'India\'s main history and art museum, on Janpath.' },
  { slug: 'mehrauli-archaeological-park', name: 'Mehrauli Archaeological Park', hindi: 'महरौली पुरातत्व पार्क', area: 'Delhi', category: 'park', lat: 28.5195, lng: 77.1867, stations: ['qutab-minar'], blurb: 'Over 100 historic monuments next to the Qutub complex.' },
  { slug: 'sarojini-nagar-market', name: 'Sarojini Nagar Market', hindi: 'सरोजिनी नगर मार्केट', area: 'Delhi', category: 'market', lat: 28.577, lng: 77.199, stations: ['sarojini-nagar'], closed: 'Monday', blurb: 'Budget fashion market, liveliest in the evening.' },
  { slug: 'lajpat-nagar-market', name: 'Lajpat Nagar Central Market', hindi: 'लाजपत नगर मार्केट', area: 'Delhi', category: 'market', lat: 28.5677, lng: 77.2433, stations: ['lajpat-nagar'], closed: 'Monday', blurb: 'Clothes, fabric and home goods; a short walk from the station.' },
  { slug: 'karol-bagh-market', name: 'Karol Bagh Market', hindi: 'करोल बाग़ मार्केट', area: 'Delhi', category: 'market', lat: 28.6514, lng: 77.1907, stations: ['karol-bagh'], closed: 'Monday', blurb: 'Busy shopping area around Ajmal Khan Road and Ghaffar Market.' },
  { slug: 'khan-market', name: 'Khan Market', hindi: 'ख़ान मार्केट', area: 'Delhi', category: 'market', lat: 28.6002, lng: 77.227, stations: ['khan-market'], blurb: 'Upmarket shops, bookstores and cafés in Lutyens\' Delhi.' },
  { slug: 'paharganj-main-bazar', name: 'Paharganj Main Bazar', hindi: 'पहाड़गंज', area: 'Delhi', category: 'market', lat: 28.6425, lng: 77.2128, stations: ['ramakrishna-ashram-marg', 'new-delhi'], blurb: 'Budget hotels and shops opposite New Delhi Railway Station.' },
  { slug: 'yashobhoomi', name: 'Yashobhoomi (IICC Dwarka)', hindi: 'यशोभूमि', area: 'Delhi', category: 'venue', lat: null, lng: null, stations: ['yashobhoomi-dwarka-sector-25'], blurb: 'India International Convention and Expo Centre in Dwarka Sector 25, with its own metro station.' },
  { slug: 'dlf-mall-of-india', name: 'DLF Mall of India', hindi: 'डीएलएफ मॉल ऑफ़ इंडिया', area: 'Noida', category: 'mall', lat: 28.5672, lng: 77.321, stations: ['noida-sector-18', 'botanical-garden'], blurb: 'One of the largest malls in NCR, in Noida Sector 18.' },
  { slug: 'noida-sector-18-market', name: 'Noida Sector 18 Market', hindi: 'नोएडा सेक्टर 18', area: 'Noida', category: 'market', lat: 28.5703, lng: 77.3219, stations: ['noida-sector-18'], blurb: 'Noida\'s main shopping and eating district (Atta Market).' },
  { slug: 'worlds-of-wonder-noida', name: 'Worlds of Wonder (Noida)', hindi: 'वर्ल्ड्स ऑफ़ वंडर', area: 'Noida', category: 'park', lat: 28.564, lng: 77.326, stations: ['botanical-garden', 'noida-sector-18'], blurb: 'Amusement and water park in Noida Sector 38A.' },
  { slug: 'okhla-bird-sanctuary', name: 'Okhla Bird Sanctuary', hindi: 'ओखला पक्षी विहार', area: 'Noida', category: 'park', lat: null, lng: null, stations: ['okhla-bird-sanctuary'], blurb: 'Wetland bird sanctuary on the Yamuna, best in winter for migratory birds.' },
  { slug: 'india-expo-mart', name: 'India Expo Centre & Mart', hindi: 'इंडिया एक्सपो मार्ट', area: 'Greater Noida', category: 'venue', lat: null, lng: null, stations: ['knowledge-park-ii'], blurb: 'Exhibition venue in Knowledge Park II, Greater Noida, on the Noida Metro Aqua Line.' },
  { slug: 'cyber-hub-gurugram', name: 'DLF CyberHub', hindi: 'साइबर हब', area: 'Gurugram', category: 'market', lat: 28.495, lng: 77.089, stations: ['cyber-city', 'dlf-phase-2'], blurb: 'Restaurants and nightlife hub in DLF Cyber City, Gurugram.' },
];

const rad = d => (d * Math.PI) / 180;
export function kmBetween(a, b) {
  if (a.lat == null || b.lat == null) return null;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/** "about 8 min walk" / "15–20 min walk or e-rickshaw" / "short auto ride", from a straight-line distance. */
export function accessText(km) {
  if (km == null) return 'right next to the station';
  const walk = Math.max(5, Math.ceil((km * 1.3 * 13) / 5) * 5); // ~1.3x detour at ~13 min/km
  if (km <= 0.7) return `about ${walk} min walk`;
  if (km <= 1.8) return `about ${walk} min walk, or an e-rickshaw`;
  return 'a short auto or cab ride';
}

function build(p) {
  const stations = p.stations.map(id => {
    const st = STATIONS[id];
    if (!st) throw new Error(`Unknown station for place ${p.slug}: ${id}`);
    const km = kmBetween(p, st);
    return { id, station: st, km: km == null ? null : Math.round(km * 10) / 10 };
  });
  // Order by distance when every station has coordinates; otherwise keep the hand-picked order.
  if (stations.every(s => s.km != null)) stations.sort((a, b) => a.km - b.km);
  return { ...p, stations };
}

export const PLACES = RAW.map(build);
export const PLACE_BY_SLUG = Object.fromEntries(PLACES.map(p => [p.slug, p]));

/** Places for the station search box: "india gate" -> India Gate (nearest: Central Secretariat). */
export function searchPlaces(query, limit = 3) {
  const q = String(query || '').toLowerCase().replace(/[^a-z0-9\u0900-\u097f ]+/g, ' ').trim();
  if (q.length < 3) return [];
  const words = q.split(/\s+/);
  return PLACES
    .map(p => {
      const name = p.name.toLowerCase();
      const score = name.startsWith(q) ? 0 : name.split(/[\s(]+/).some(w => w.startsWith(q)) ? 1 : words.every(w => name.includes(w) || p.slug.includes(w)) ? 2 : p.hindi.includes(query.trim()) ? 2 : null;
      return score == null ? null : { place: p, score };
    })
    .filter(Boolean)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map(r => r.place);
}

export function linesLabel(st) {
  return st.lines.map(l => LINES[l].name).join(' / ');
}

/** Other places within a few km, for "nearby" links. */
export function nearbyPlaces(place, limit = 4, maxKm = 3) {
  return PLACES.filter(p => p.slug !== place.slug)
    .map(p => ({ place: p, km: kmBetween(place, p) ?? (p.stations[0].id === place.stations[0].id ? 0 : null) }))
    .filter(x => x.km != null && x.km <= maxKm)
    .sort((a, b) => a.km - b.km)
    .slice(0, limit);
}
