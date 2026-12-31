// Blog articles. Facts that can be computed (stations, interchanges, routes, fares) come from the network data,
// so articles stay in step with the route finder. Body blocks are rendered by components/blog/BlogBody.jsx.
import { LINES, STATIONS, STATION_LIST, SERVICES } from '../metro/network.js';
import { FARE_SLABS, smartCardFare } from '../metro/fare.js';
import { PEAK_HEADWAY, SERVICE_HOURS, TEMPORARY_NOTICES, formatClock } from '../metro/time.js';
import { LINE_GUIDES, LINE_GUIDE_SLUG } from './lineGuides.js';
import { BLOG_CATEGORIES, NETWORK_UPDATED, REVIEWED_ON } from './meta.js';

const st = id => {
  if (!STATIONS[id]) throw new Error(`Unknown station in blog: ${id}`);
  return STATIONS[id];
};
const sl = id => `[${st(id).name}](/station/${id})`;
const lineLink = key => `[${LINES[key].name}](/blogs/${LINE_GUIDE_SLUG[key]})`;
const linesOf = id => st(id).lines.map(l => LINES[l].name).join(' / ');
const slabLabel = (s, i) => (i === 0 ? 'Up to 2 km' : s.upToKm === Infinity ? `More than ${FARE_SLABS[i - 1].upToKm} km` : `${FARE_SLABS[i - 1].upToKm}–${s.upToKm} km`);

const fareChart = {
  slug: 'delhi-metro-fare-chart-2026',
  category: 'fares-tickets',
  title: 'Delhi Metro Fare Chart 2026: Token, Smart Card & Sunday Fares',
  shortTitle: 'Fare chart 2026',
  description: 'Latest Delhi Metro fare chart (₹11 to ₹64) with Sunday and holiday fares, smart card and NCMC discounts, off-peak timings and example fares between popular stations.',
  tags: ['Fare', 'Smart card', 'Token'],
  body: [
    { p: 'Delhi Metro fares depend only on the distance of the shortest route between the station where you enter and the station where you exit. Changing lines inside the station does not cost extra. The current fare table has been in force since 25 August 2025 and still applies in ' + NETWORK_UPDATED + '.' },
    { h2: 'Delhi Metro fare chart' },
    { table: { head: ['Distance', 'Monday–Saturday', 'Sunday & national holidays'], rows: FARE_SLABS.map((s, i) => [slabLabel(s, i), `₹${s.normal}`, `₹${s.sunday}`]) } },
    { p: 'National holidays here are 26 January, 15 August and 2 October. On those days and on every Sunday each journey longer than 2 km drops one slab.' },
    { h2: 'Smart card and NCMC fares' },
    { p: 'Paying with a DMRC smart card or a National Common Mobility Card (NCMC) gives 10% off every trip. In off-peak hours (before 8 AM, between 12 noon and 5 PM, and after 9 PM) the discount goes up to 20%.' },
    { table: { head: ['Token fare', 'Smart card (peak)', 'Smart card (off-peak)'], rows: FARE_SLABS.map(s => [`₹${s.normal}`, `₹${smartCardFare(s.normal, false).toFixed(2)}`, `₹${smartCardFare(s.normal, true).toFixed(2)}`]) } },
    { h2: 'Lines with a separate fare' },
    {
      ul: [
        `${lineLink('airport')}: its own fare table. You need a separate ticket even when you change from the Yellow or Blue Line.`,
        `${lineLink('aqua')}: run by NMRC, separate ticket. Change at ${sl('noida-sector-52')} (Blue Line) to ${sl('noida-sector-51')}.`,
        `${lineLink('rapid')}: separate ticket. Change at ${sl('sikanderpur')}.`,
      ]
    },
    { h2: 'Example fares between popular stations' },
    { p: 'Each card shows the weekday token fare for the shortest route. Open a card for the platform and every stop.' },
    { routes: [['rajiv-chowk', 'millennium-city-centre-gurugram'], ['kashmere-gate', 'noida-city-centre'], ['new-delhi', 'hauz-khas'], ['dwarka-sector-21', 'rajiv-chowk'], ['anand-vihar', 'kashmere-gate'], ['botanical-garden', 'kalkaji-mandir']] },
    { h2: 'Tips to pay less' },
    {
      ul: [
        'Use a smart card or NCMC card instead of a token: 10% off always, 20% off in off-peak hours.',
        'If your timing is flexible, travel between 12 noon and 5 PM for the bigger discount.',
        'Sunday trips over 2 km cost one slab less.',
        'Use the [route finder](/route-planner): it shows the fare for the route you will actually take, including any separate tickets.',
      ]
    },
  ],
  faq: [
    { q: 'What is the minimum Delhi Metro fare in 2026?', a: 'The minimum fare is ₹11 for journeys up to 2 km.' },
    { q: 'What is the maximum Delhi Metro fare?', a: 'The maximum token fare on DMRC lines is ₹64 for journeys longer than 32 km (₹54 on Sundays and national holidays). The Airport Express has its own fares.' },
    { q: 'Is the Delhi Metro fare lower on Sundays?', a: 'Yes. On Sundays and on 26 January, 15 August and 2 October every journey longer than 2 km is charged one slab lower.' },
    { q: 'How much discount does a Delhi Metro smart card give?', a: '10% on every trip, and 20% when you travel before 8 AM, between 12 noon and 5 PM or after 9 PM.' },
  ],
};

const tickets = {
  slug: 'delhi-metro-smart-card-vs-token-vs-qr-ticket',
  category: 'fares-tickets',
  title: 'Delhi Metro Smart Card vs Token vs QR Ticket: Which Is Best in 2026?',
  shortTitle: 'Smart card vs token vs QR',
  description: 'Compare Delhi Metro tokens, QR tickets, DMRC smart cards and NCMC cards: discounts, where to buy, which lines accept them and which option saves the most.',
  tags: ['Smart card', 'QR ticket', 'NCMC'],
  body: [
    { p: 'There are four common ways to pay for the Delhi Metro. They all take you through the same gates, but they cost different amounts. Here is how they compare and which one to pick.' },
    { h2: 'Quick comparison' },
    {
      table: {
        head: ['Option', 'Best for', 'Discount'], rows: [
          ['Token', 'A one-off trip', 'None'],
          ['QR ticket (app, WhatsApp, machines)', 'Occasional trips without queueing', 'None on the fare table'],
          ['DMRC smart card', 'Regular travel', '10% always, 20% off-peak'],
          ['NCMC (bank) card', 'Regular travel with one card for metro and shopping', 'Same as smart card on DMRC'],
        ]
      }
    },
    { h2: 'Token' },
    { p: 'Tokens are sold at ticket counters and vending machines for a single journey. You tap it at entry and drop it into the exit gate. Simple, but you pay the full fare and may have to queue.' },
    { h2: 'QR tickets' },
    { p: 'You can buy a QR ticket on your phone through the DMRC Momentum 2.0 app or on WhatsApp, and also at QR vending machines. Show the QR code at the gate scanner. This avoids the ticket queue, which helps at busy stations such as Rajiv Chowk and Kashmere Gate.' },
    { h2: 'DMRC smart card' },
    { p: 'A smart card is the cheapest way to travel if you use the metro more than a couple of times a week. You get 10% off every trip, and 20% off before 8 AM, between 12 noon and 5 PM and after 9 PM. Recharge it at counters, vending machines or online.' },
    { h2: 'NCMC cards' },
    { p: 'National Common Mobility Cards issued by banks (RuPay) work at DMRC gates and get the same discount as a DMRC smart card. Make sure the card is enabled for transit before you rely on it.' },
    { h2: 'Separate systems' },
    { p: `The ${lineLink('aqua')} and ${lineLink('rapid')} are separate systems and the ${lineLink('airport')} has its own fares, so check that your ticket or card is accepted there before you travel.` },
    { h2: 'Which one should you pick?' },
    { ul: ['Visiting for a day: QR ticket on your phone.', 'Travelling a few times a week or daily: smart card or NCMC card.', 'Travelling off-peak (noon to 5 PM): smart card, for the 20% discount.'] },
    { note: 'See the exact fare for your trip, with and without a smart card, in the [route finder](/route-planner) or the [fare chart](/blogs/delhi-metro-fare-chart-2026).' },
  ],
  faq: [
    { q: 'Is a smart card cheaper than a token in Delhi Metro?', a: 'Yes. A smart card gives 10% off every trip and 20% off in off-peak hours (before 8 AM, 12 noon–5 PM and after 9 PM).' },
    { q: 'Can I buy a Delhi Metro ticket on my phone?', a: 'Yes. QR tickets are sold through the DMRC Momentum 2.0 app and on WhatsApp; you scan the QR code at the gate.' },
    { q: 'Does an NCMC card work in Delhi Metro?', a: 'Yes. RuPay NCMC cards issued by banks are accepted at DMRC gates and get the same discount as a DMRC smart card.' },
  ],
};

const timings = {
  slug: 'delhi-metro-timings-first-last-train',
  category: 'travel-tips',
  updated: '2026-12-21',
  title: 'Delhi Metro Timings 2026: First Train 5:30 AM, Last Train 11:30 PM (All Lines)',
  shortTitle: 'Metro timings',
  description: 'Delhi Metro starts at about 5:30 AM and the last trains leave around 11:30 PM; Airport Express from 4:45 AM. First and last train and peak frequency for every line, plus current timing changes.',
  tags: ['Timings', 'First train', 'Last train'],
  body: [
    { p: 'Most Delhi Metro lines run from about 5:30 AM until about 11:30 PM. The table shows typical first and last departures from the terminal stations and how often trains come in peak hours. Times at stations in the middle of a line are later than at the terminals, so allow a margin for the last train.' },
    { h2: 'Timings by line' },
    { table: { head: ['Line', 'First train (about)', 'Last train (about)', 'Peak frequency'], rows: Object.keys(LINES).map(k => [lineLink(k), formatClock(SERVICE_HOURS[k][0]), formatClock(SERVICE_HOURS[k][1]), `every ${PEAK_HEADWAY[k] ?? 5} min`]) } },
    ...(TEMPORARY_NOTICES.length ? [{ h2: 'Temporary changes' }, ...TEMPORARY_NOTICES.map(n => ({ note: n.note }))] : []),
    { h2: 'Peak hours' },
    { p: 'Trains are most crowded on weekdays from about 8 to 11 AM and 5 to 8 PM. Rajiv Chowk, Kashmere Gate, Hauz Khas and Botanical Garden interchanges are busiest then. If you can, travel after 12 noon: the trains are emptier and smart card users get 20% off until 5 PM.' },
    { h2: 'Plan around the last train' },
    { ul: ['Start long journeys with interchanges before about 10:30 PM.', 'The route finder warns you when a line on your route is likely to have stopped running at the time you choose.', 'The Airport Express starts earlier than other lines, which helps with early flights.'] },
    { note: 'Open the [route finder](/route-planner), choose "Later" and enter your departure time to see whether every line on your route is running.' },
  ],
  faq: [
    { q: 'What time does the Delhi Metro start?', a: 'Most lines start at about 5:30 AM from the terminal stations. The Airport Express starts earlier, at about 4:45 AM.' },
    { q: 'What time is the last metro in Delhi?', a: 'The last trains on most lines leave the terminal stations at about 11:30 PM.' },
    { q: 'How often do Delhi Metro trains run?', a: 'In peak hours every 2.5–5 minutes on the busiest lines (Yellow, Blue, Red, Violet), and every 5–10 minutes on the others.' },
    { q: 'Delhi me metro kitne baje tak chalti hai?', a: 'Zyadatar lines par metro subah lagbhag 5:30 baje shuru hoti hai aur aakhri train terminal stations se raat lagbhag 11:30 baje nikalti hai. Airport Express subah 4:45 baje se chalti hai. Apne station ka last train time route finder me "Later" chun kar dekhein.' },
    { q: 'Last metro kitne baje hai?', a: 'Aakhri metro terminal stations se raat lagbhag 11:30 baje chalti hai. Beech ke stations par ye usse thodi der baad pahunchti hai, isliye 11 baje tak station pahunch jaayein.' },
  ],
};

const pinkRing = {
  slug: 'pink-line-ring-delhi-metro-2026',
  category: 'travel-tips',
  title: 'Pink Line Is Now a Ring: How the Circular Line and Shiv Vihar Shuttle Work',
  shortTitle: 'Pink Line ring explained',
  description: 'The Pink Line became a full ring on 8 March 2026. Learn how "+" and "−" Circular Line trains work, where to change for Shiv Vihar, and the new interchanges.',
  tags: ['Pink Line', 'Ring', 'New section'],
  body: [
    { p: `With the Majlis Park–Maujpur-Babarpur section that opened on 8 March 2026, the ${lineLink('pink')} became a full ring around Delhi. You can now travel round the ring in either direction without changing trains.` },
    { h2: 'How the "+" and "−" Circular Line trains work' },
    { p: 'Trains on the ring are shown on the indicators as the "+" Circular Line (clockwise) or the "−" Circular Line (anticlockwise). Choose the direction that reaches your station in fewer stops; the route finder does this for you and tells you which platform to use.' },
    { h2: 'Going to Gokulpuri, Johri Enclave or Shiv Vihar' },
    { p: `The stretch from ${sl('maujpur-babarpur')} to ${sl('shiv-vihar')} runs as a separate shuttle. Change trains at Maujpur-Babarpur.` },
    { h2: 'Interchange stations on the ring' },
    { ul: STATION_LIST.filter(s => s.lines.includes('pink') && s.lines.length > 1).map(s => `${sl(s.id)}: ${s.lines.filter(l => l !== 'pink').map(l => LINES[l].name).join(', ')}`) },
    { h2: 'Useful journeys on the ring' },
    { routes: [['majlis-park', 'maujpur-babarpur'], ['anand-vihar', 'dilli-haat-ina'], ['lajpat-nagar', 'azadpur'], ['maujpur-babarpur', 'shiv-vihar']] },
    { note: `See all stations in order in the ${lineLink('pink')} guide.` },
  ],
  faq: [
    { q: 'Is the Delhi Metro Pink Line circular?', a: 'Yes. Since 8 March 2026 the Pink Line runs as a full ring, with "+" (clockwise) and "−" (anticlockwise) Circular Line trains.' },
    { q: 'How do I reach Shiv Vihar on the Pink Line?', a: 'Take a ring train to Maujpur-Babarpur and change to the shuttle for Gokulpuri, Johri Enclave and Shiv Vihar.' },
  ],
};

const interchangeGuide = {
  slug: 'delhi-metro-interchange-stations-list',
  category: 'travel-tips',
  title: `All Delhi Metro Interchange Stations (${STATION_LIST.filter(s => s.lines.length > 1).length}) and How to Change Lines`,
  shortTitle: 'Interchange stations list',
  description: 'Complete list of Delhi Metro interchange stations with the lines at each, walkway connections like Noida Sector 52–51, and tips for changing lines quickly.',
  tags: ['Interchange', 'Stations list'],
  body: [
    { p: `An interchange station lets you change from one metro line to another without leaving the station. Here is every interchange on the network in ${NETWORK_UPDATED}, with the lines at each.` },
    { h2: 'Interchange stations and their lines' },
    { interchanges: true },
    { h2: 'Walkway connections' },
    { p: `Some changes need a short walk between two stations: ${sl('noida-sector-52')} (Blue Line) to ${sl('noida-sector-51')} (Aqua Line) is the most used. The route finder shows these walks and how long they take.` },
    { h2: 'Tips for changing lines' },
    {
      ul: [
        'Follow the overhead signs in the colour of the line you are changing to.',
        'Check the platform for your direction before you go down to it; the route finder gives the platform number.',
        'At busy interchanges (Rajiv Chowk, Kashmere Gate) allow 4–6 minutes in peak hours.',
        'Choose "Fewest changes" in the route finder if you are carrying luggage: it avoids extra interchanges even if the ride is a little longer.',
      ]
    },
  ],
  faq: [
    { q: 'Which is the biggest interchange station in Delhi Metro?', a: 'Kashmere Gate links three lines (Red, Yellow and Violet). Rajiv Chowk (Yellow and Blue) is the busiest.' },
    { q: 'Do I need a new ticket when changing lines?', a: 'No, not between DMRC lines. You only need a separate ticket for the Airport Express, Noida Metro Aqua Line and Rapid Metro Gurugram.' },
  ],
};

const airport = {
  slug: 'new-delhi-railway-station-to-airport-by-metro',
  category: 'route-guides',
  title: 'New Delhi Railway Station to IGI Airport by Metro (T1, T2, T3)',
  shortTitle: 'New Delhi to airport by metro',
  description: 'How to reach IGI Airport Terminal 3, Terminal 2 and Terminal 1 from New Delhi Railway Station by metro: Airport Express route, travel time, fare and where to change.',
  tags: ['Airport Express', 'New Delhi', 'IGI Airport'],
  body: [
    { p: `The fastest way from ${sl('new-delhi')} to the airport is the ${lineLink('airport')}. Its station is on the Ajmeri Gate side of New Delhi Railway Station, next to the Yellow Line station.` },
    { h2: 'To Terminal 3 (and Terminal 2)' },
    { route: ['new-delhi', 'igi-airport-t3'] },
    { p: 'Terminal 2 is next to Terminal 3, so use the IGI Airport station for both.' },
    { h2: 'To Terminal 1' },
    { p: `Terminal 1 is on the Magenta Line, not the Airport Express. ${sl('terminal-1-igi-airport')} station is right at the terminal.` },
    { route: ['new-delhi', 'terminal-1-igi-airport'] },
    { h2: 'From Connaught Place' },
    { route: ['rajiv-chowk', 'igi-airport-t3'] },
    { h2: 'Good to know' },
    { ul: ['The Airport Express needs its own ticket; DMRC tokens from other lines do not work on it.', 'The Airport Express starts earlier than other lines, at about 4:45 AM.', 'Check which terminal your flight uses: Terminal 1 and Terminal 3 are on different lines.'] },
  ],
  faq: [
    { q: 'How do I go from New Delhi Railway Station to the airport by metro?', a: 'Take the Airport Express from New Delhi station (Ajmeri Gate side) to IGI Airport station for Terminals 2 and 3. For Terminal 1 take the Magenta Line to Terminal 1-IGI Airport.' },
    { q: 'Which metro goes to Delhi airport Terminal 1?', a: 'The Magenta Line. Its Terminal 1-IGI Airport station is at the terminal.' },
  ],
};

const TOURIST_PLACES = [
  ['Red Fort', 'lal-qila', 'Right next to the fort; take the Red Fort exit.', '/places/red-fort-delhi'],
  ['Jama Masjid', 'jama-masjid', 'A short walk through the old city lanes.'],
  ['Chandni Chowk market', 'chandni-chowk', 'The station opens onto the market.'],
  ['India Gate & Kartavya Path', 'central-secretariat', 'About 2 km walk along Kartavya Path, or take an auto.', '/places/india-gate'],
  ['Connaught Place', 'rajiv-chowk', 'Exits open directly into the inner and outer circles.'],
  ['Qutub Minar', 'qutab-minar', 'About 1.5 km; take an auto or e-rickshaw.', '/places/qutub-minar'],
  ['Lotus Temple', 'kalkaji-mandir', 'About 10 minutes on foot.'],
  ['Akshardham Temple', 'akshardham', 'Short walk from the station.'],
  ['Humayun’s Tomb', 'jawaharlal-nehru-stadium', 'About 2.5 km; an auto is easiest.'],
  ['Dilli Haat INA', 'dilli-haat-ina', 'Exit straight to Dilli Haat.'],
  ['Hauz Khas Village', 'hauz-khas', 'About 2 km; take an auto.'],
  ['Bharat Mandapam (Pragati Maidan)', 'supreme-court', 'Formerly Pragati Maidan station.'],
  ['Delhi University North Campus', 'vishwavidyalaya', 'Station is at the campus.'],
];

const tourist = {
  slug: 'tourist-places-in-delhi-by-metro',
  category: 'tourist-guide',
  title: 'Tourist Places in Delhi by Metro: Nearest Station for Every Attraction',
  shortTitle: 'Delhi sightseeing by metro',
  description: 'Nearest metro station for Red Fort, India Gate, Qutub Minar, Lotus Temple, Akshardham, Humayun’s Tomb and more, with the line, walking tips and a ready one-day metro plan.',
  tags: ['Tourism', 'Nearest station'],
  body: [
    { p: 'Almost every major sight in Delhi is within a short walk or auto ride of a metro station. Use the table to find the nearest station, then open it for platforms and routes.' },
    { h2: 'Nearest metro station for each attraction' },
    { table: { head: ['Place', 'Nearest station', 'Line', 'Tip'], rows: TOURIST_PLACES.map(([place, id, tip, page]) => [page ? `[${place}](${page})` : place, sl(id), linesOf(id), tip]) } },
    { h2: 'A one-day metro plan' },
    {
      ol: [
        `Morning in Old Delhi: Red Fort (${sl('lal-qila')}), Jama Masjid and Chandni Chowk.`,
        `Lunch in Connaught Place (${sl('rajiv-chowk')}).`,
        `Afternoon at India Gate and Kartavya Path from ${sl('central-secretariat')}.`,
        `Evening at Qutub Minar (${sl('qutab-minar')}) or Dilli Haat (${sl('dilli-haat-ina')}).`,
      ]
    },
    { h2: 'Routes between the sights' },
    { routes: [['lal-qila', 'rajiv-chowk'], ['rajiv-chowk', 'central-secretariat'], ['central-secretariat', 'qutab-minar'], ['new-delhi', 'akshardham']] },
    { note: 'For a day of sightseeing a smart card is cheaper than buying tokens for each trip. See [smart card vs token](/blogs/delhi-metro-smart-card-vs-token-vs-qr-ticket).' },
  ],
  faq: [
    { q: 'Which metro station is nearest to Red Fort?', a: 'Lal Qila station on the Violet Line. Chandni Chowk (Yellow Line) is also close.' },
    { q: 'Which metro station is nearest to India Gate?', a: 'Central Secretariat (Yellow and Violet Lines), about 2 km away along Kartavya Path. Khan Market on the Violet Line is another option.' },
    { q: 'Which metro station is nearest to Qutub Minar?', a: 'Qutab Minar station on the Yellow Line, about 1.5 km away.' },
    { q: 'Which metro station is nearest to Lotus Temple?', a: 'Kalkaji Mandir (Violet and Magenta Lines), about 10 minutes on foot.' },
  ],
};

const RENAMED = [
  ['Pitampura', 'madhuban-chowk'],
  ['Rohini East', 'rohini'],
  ['Rohini West', 'dr-baba-saheb-ambedkar-hospital'],
  ['Dwarka', 'dwarka-kakrola'],
  ['Udyog Bhawan', 'seva-teerth'],
  ['Mayur Vihar Pocket 1', 'shree-ram-mandir-mayur-vihar'],
  ['North Pitampura', 'haiderpur-village'],
  ['Pragati Maidan', 'supreme-court'],
];

const renamed = {
  slug: 'delhi-metro-renamed-stations-2026',
  category: 'travel-tips',
  title: 'Renamed Delhi Metro Stations: Old and New Names (2026 List)',
  shortTitle: 'Renamed stations',
  description: 'Pitampura is now Madhuban Chowk, Udyog Bhawan is Seva Teerth, Rohini West is Dr. Baba Saheb Ambedkar Hospital and more. Full list of renamed Delhi Metro stations with lines.',
  tags: ['Renamed stations', 'Updates'],
  body: [
    { p: 'Several Delhi Metro stations have new names. Station boards, announcements and maps use the new names, which can be confusing if you know the old ones. Here is the full list.' },
    { h2: 'Old and new station names' },
    { table: { head: ['Old name', 'New name', 'Line'], rows: RENAMED.map(([old, id]) => [old, sl(id), linesOf(id)]) } },
    { note: 'You can type either the old or the new name in the [route finder](/route-planner); it understands both.' },
  ],
  faq: [
    { q: 'What is the new name of Pitampura metro station?', a: 'Pitampura station on the Red Line is now called Madhuban Chowk.' },
    { q: 'What is the new name of Udyog Bhawan metro station?', a: 'Udyog Bhawan on the Yellow Line is now Seva Teerth.' },
  ],
};

const noidaGurugram = {
  slug: 'noida-to-gurugram-by-metro',
  category: 'route-guides',
  title: 'Noida to Gurugram by Metro: Route, Interchange, Time and Fare',
  shortTitle: 'Noida to Gurugram by metro',
  description: 'How to travel from Noida City Centre or Noida Sector 18 to Millennium City Centre Gurugram and Cyber City by metro, with the interchange, platform, time and fare.',
  tags: ['Noida', 'Gurugram', 'Blue Line', 'Yellow Line'],
  body: [
    { p: 'Noida and Gurugram are on opposite sides of Delhi. There are two good metro routes: a faster one with two changes using the Magenta Line, and a slightly longer one with a single change at Rajiv Chowk.' },
    { h2: 'Noida City Centre to Millennium City Centre Gurugram' },
    { route: ['noida-city-centre', 'millennium-city-centre-gurugram'] },
    { p: `With one change instead: take the Blue Line to ${sl('rajiv-chowk')} and the Yellow Line from there. It takes about 7 minutes longer but avoids an extra interchange, which helps with luggage. Choose "Fewest changes" in the [route finder](/route-planner) to see it.` },
    { h2: 'Noida City Centre to Cyber City (Rapid Metro)' },
    { route: ['noida-city-centre', 'sikanderpur'] },
    { p: `For DLF Cyber City change at ${sl('sikanderpur')} to the ${lineLink('rapid')}, which needs a separate ticket.` },
    { h2: 'Tips' },
    { ul: ['Morning trains towards Gurugram are crowded from about 8:30 AM: start earlier if you can.', 'A smart card saves 10–20% on this long, top-slab journey.'] },
  ],
  faq: [
    { q: 'How do I go from Noida to Gurugram by metro?', a: 'The fastest way is the Blue Line to Botanical Garden, the Magenta Line to Hauz Khas and the Yellow Line to Millennium City Centre Gurugram (about 85 minutes). With only one change, take the Blue Line to Rajiv Chowk and the Yellow Line from there (about 90 minutes).' },
  ],
};

const anandVihar = {
  slug: 'anand-vihar-isbt-to-new-delhi-railway-station-by-metro',
  category: 'route-guides',
  title: 'Anand Vihar ISBT to New Delhi Railway Station by Metro',
  shortTitle: 'Anand Vihar to New Delhi',
  description: 'Metro route from Anand Vihar ISBT and railway terminal to New Delhi Railway Station: line, interchange, platform, travel time and fare.',
  tags: ['Anand Vihar', 'New Delhi', 'Blue Line'],
  body: [
    { p: `${sl('anand-vihar')} metro station serves both the Anand Vihar ISBT bus terminal and Anand Vihar railway terminal. Here is the quickest way to New Delhi Railway Station.` },
    { h2: 'Best route' },
    { route: ['anand-vihar', 'new-delhi'] },
    { h2: 'To Kashmere Gate ISBT' },
    { route: ['anand-vihar', 'kashmere-gate'] },
  ],
  faq: [
    { q: 'How do I go from Anand Vihar to New Delhi Railway Station by metro?', a: 'Take the Blue Line from Anand Vihar to Rajiv Chowk and change to the Yellow Line for one stop to New Delhi. The route finder shows the platforms.' },
  ],
};

// Seasonal: update the "this year" note as soon as DMRC publishes its 31 December advisory.
const newYearEve = {
  slug: 'delhi-metro-new-year-eve-31-december-timings',
  category: 'travel-tips',
  date: '2026-12-18',
  updated: '2026-12-31',
  title: "Delhi Metro on New Year's Eve 2026: 31 December Timings, Last Train & Rajiv Chowk Exit",
  shortTitle: "New Year's Eve metro guide",
  description: "Will Delhi Metro run late on 31 December 2026? Last train times, the Rajiv Chowk exit restriction seen every New Year's Eve, stations to use for Connaught Place and India Gate, and tips.",
  tags: ["New Year's Eve", 'Timings', 'Rajiv Chowk', 'Connaught Place'],
  body: [
    { p: `On 31 December huge crowds head to Connaught Place, India Gate, Hauz Khas and Gurugram's Cyber Hub, and the metro is the easiest way to get there and back. The one place that changes every year is ${sl('rajiv-chowk')}, the station under Connaught Place.` },
    { note: "**Update, 31 December 2026 (evening):** Delhi Traffic Police has issued its New Year's Eve advisory: **vehicles cannot enter Connaught Place from 7 PM** until the celebrations end, except those with a pass. Vehicles are stopped at points such as Mandi House, Bengali Market, Gole Market, GPO, Patel Chowk and Windsor Place roundabouts. Parking is on Kali Bari Marg, Pandit Pant Marg and Bhai Veer Singh Marg. So for CP tonight, **take the metro**. We still could not find a separate DMRC notice for 2026, so check @OfficialDMRC before you leave, and plan for past years' rules: **Rajiv Chowk exits may close from about 9 PM**, and QR tickets to Rajiv Chowk may stop from about 8 PM." },
    { h2: "Tonight's quick plan" },
    { ul: [
      'Going to Connaught Place after 8 PM? Get off at Barakhamba Road, Patel Chowk or Janpath instead of Rajiv Chowk.',
      'Buy your return ticket or recharge your smart card **before** you leave home.',
      'Want to see in the New Year at CP or India Gate? Plan to get home by road, because trains do not usually run all night.',
      'Taking the metro home? Leave by about 11 PM; last trains leave the terminal stations at about 11:30 PM.',
    ] },
    { h2: "What happened on past New Year's Eves" },
    { table: {
      head: ['Year', 'Rajiv Chowk on 31 December'],
      rows: [
        ['2023', 'No exit from 9 PM; entry allowed until the last train'],
        ['2024', 'No exit from 9 PM (entry allowed until the last train); QR tickets to Rajiv Chowk not issued on the DMRC app after 8 PM. A revision a day later kept the station open with only gates 5 and 6 closed'],
      ],
    } },
    { p: 'Every other station ran on the normal timetable both years. In 2024 Delhi Traffic Police also closed Connaught Place to vehicles without a pass from 8 PM until the celebrations ended after midnight.' },
    { p: 'In short: you can usually still **board** at Rajiv Chowk late in the evening, but getting **out** there after about 9 PM may be blocked or limited to some gates. Connaught Place roads are also closed to vehicles from the evening, so do not plan on a cab drop at CP.' },
    { h2: 'Metro timings on 31 December' },
    { ul: [
      'Trains normally run on the regular timetable: last trains leave the terminal stations at about 11:30 PM (see [first and last train on every line](/blogs/delhi-metro-timings-first-last-train)).',
      'Trains do not usually run all night. If you want to see in the New Year at CP or India Gate, plan your way home by road, or leave by about 11 PM to catch the last metro.',
      'On 1 January the first trains start at about 5:30 AM as usual.',
      'Expect very crowded trains towards Rajiv Chowk, Mandi House and Central Secretariat from about 6 PM.',
    ] },
    { h2: 'Stations to use instead of Rajiv Chowk' },
    { p: 'All of these are a 5–12 minute walk from the CP circle and avoid the Rajiv Chowk crowd:' },
    { ul: [
      `${sl('barakhamba-road')} (${linesOf('barakhamba-road')}): east side of CP, one stop from Rajiv Chowk.`,
      `${sl('patel-chowk')} (${linesOf('patel-chowk')}): south side, towards Janpath and Parliament Street.`,
      `${sl('janpath')} (${linesOf('janpath')}): south of CP, near Janpath market.`,
      `${sl('shivaji-stadium')} (Airport Express): west side; this line needs its own ticket.`,
    ] },
    { route: ['noida-city-centre', 'barakhamba-road'] },
    { route: ['millennium-city-centre-gurugram', 'patel-chowk'] },
    { h2: 'Other New Year spots by metro' },
    { p: 'Heading to a party in Gurugram, Delhi or Noida? See [New Year party and club areas with the nearest metro station](/blogs/new-year-party-places-gurugram-delhi-noida-nearest-metro): Cyber Hub, Golf Course Road, Hauz Khas Village, Aerocity, Noida Sector 18 and more.' },
    { ul: [
      `**India Gate:** ${sl('central-secretariat')} or ${sl('khan-market')}, then walk about 20 minutes. Roads around Kartavya Path are usually closed to traffic that night.`,
      `**Hauz Khas Village:** ${sl('hauz-khas')} (${linesOf('hauz-khas')}).`,
      `**Cyber Hub, Gurugram:** ${sl('cyber-city')} on the ${lineLink('rapid')} (separate ticket).`,
      `**Aerocity hotels:** ${sl('delhi-aerocity')} on the ${lineLink('airport')}.`,
    ] },
    { h2: 'Tips for a smooth night' },
    { ul: [
      'Recharge your smart card or buy a QR ticket on your phone before you leave: token queues are very long that evening.',
      'Note your return route and the last train time before you go; use the route finder with "Later" to check it.',
      'Agree on a meeting point outside the station in case your group gets separated.',
      'Carry little: bag checks at busy stations take longer on 31 December.',
    ] },
    { note: 'Open the [route finder](/route-planner), choose "Later" and enter your return time to see whether every line on your way home is still running.' },
  ],
  faq: [
    { q: 'Will Delhi Metro run all night on 31 December?', a: 'Not usually. In recent years the metro ran on its regular timetable on New Year\'s Eve, with last trains leaving the terminal stations at about 11:30 PM. Check the DMRC advisory published just before 31 December.' },
    { q: 'Is Rajiv Chowk metro station closed on New Year\'s Eve?', a: 'In recent years DMRC has not closed it for boarding, but has restricted exits from about 9 PM to control crowds at Connaught Place. In 2024 the rule was revised so only gates 5 and 6 were closed.' },
    { q: 'Which metro station is best for Connaught Place on New Year\'s Eve?', a: 'Barakhamba Road (Blue Line), Patel Chowk (Yellow Line) and Janpath (Violet Line) are all a short walk from CP and much less crowded than Rajiv Chowk.' },
    { q: '31 December ko Delhi Metro kitne baje tak chalegi?', a: 'Aam taur par normal timetable chalta hai: aakhri train terminal stations se lagbhag 11:30 PM par nikalti hai. Rajiv Chowk par raat 9 baje ke baad exit band ho sakta hai, isliye Barakhamba Road ya Patel Chowk use karein.' },
    { q: 'Has DMRC announced the 2026 New Year\'s Eve arrangements?', a: 'As of the evening of 31 December 2026 we could not find a separate DMRC notice. Delhi Traffic Police has closed Connaught Place to vehicles from 7 PM, so the metro is the best way to reach CP. Check DMRC\'s official X account (@OfficialDMRC) before you travel. In 2023 and 2024 DMRC closed the Rajiv Chowk exits from 9 PM while keeping entry open until the last train.' },
    { q: 'Can I buy a QR ticket to Rajiv Chowk on New Year\'s Eve?', a: 'In 2024 the DMRC app stopped issuing QR tickets to Rajiv Chowk after 8 PM. Buy a ticket to Barakhamba Road, Patel Chowk or Janpath instead, or use a smart card.' },
  ],
};

const aiims = {
  slug: 'aiims-safdarjung-hospital-metro-station-guide',
  category: 'route-guides',
  date: '2026-12-21',
  updated: '2026-12-21',
  title: 'AIIMS & Safdarjung Hospital by Metro: Nearest Station, Platform & Routes (2026)',
  shortTitle: 'AIIMS & Safdarjung by metro',
  description: 'AIIMS metro station (Yellow Line) serves both AIIMS and Safdarjung Hospital. Platform, time and fare from New Delhi station (under 20 min, ₹32), Nizamuddin, Anand Vihar, Noida and Gurugram.',
  tags: ['AIIMS', 'Safdarjung Hospital', 'Yellow Line', 'Hospital'],
  body: [
    { p: `The nearest metro station to AIIMS Delhi and Safdarjung Hospital is ${sl('aiims')} on the ${lineLink('yellow')}. The station is on Aurobindo Marg, right between the two hospitals: AIIMS is on one side of the road and Safdarjung Hospital on the other, each a few minutes' walk from the exits. Follow the signboards inside the station for the hospital you need.` },
    { note: '**Quick answer:** Get off at **AIIMS** on the Yellow Line. From New Delhi Railway Station it is a direct train, under 20 minutes and ₹32. From Hazrat Nizamuddin, take the Pink Line to Dilli Haat - INA and change to the Yellow Line for one stop.' },
    { h2: 'Which platform at AIIMS station' },
    { table: {
      head: ['Coming from', 'Get off at AIIMS on'],
      rows: [
        ['New Delhi, Rajiv Chowk, Kashmere Gate, INA (north side)', `Platform ${st('aiims').platforms.yellow['+']} (train towards Millennium City Centre Gurugram)`],
        ['Gurugram, Hauz Khas, Green Park (south side)', `Platform ${st('aiims').platforms.yellow['-']} (train towards Samaypur Badli)`],
      ],
    } },
    { p: `The stations on either side are ${sl('dilli-haat-ina')} (north, interchange with the ${lineLink('pink')}) and ${sl('green-park')} (south). ${sl('hauz-khas')}, two stops south, is the interchange with the ${lineLink('magenta')}.` },
    { h2: 'From New Delhi Railway Station' },
    { route: ['new-delhi', 'aiims'] },
    { p: 'Many patients arrive by train. Follow the Metro signs from the railway platforms to the Yellow Line station and take a train towards Millennium City Centre Gurugram. No change is needed.' },
    { h2: 'From Hazrat Nizamuddin Railway Station' },
    { route: ['sarai-kale-khan-nizamuddin', 'aiims'] },
    { p: `The metro station next to Hazrat Nizamuddin railway station is ${sl('sarai-kale-khan-nizamuddin')} on the Pink Line. Change at Dilli Haat - INA, where the Pink and Yellow Line platforms are linked inside the station.` },
    { h2: 'From bus terminals and other cities' },
    { routes: [['anand-vihar', 'aiims'], ['kashmere-gate', 'aiims'], ['noida-city-centre', 'aiims'], ['millennium-city-centre-gurugram', 'aiims'], ['botanical-garden', 'aiims'], ['vaishali', 'aiims']] },
    { ul: [
      `**Anand Vihar ISBT / railway terminal:** Blue Line to ${sl('rajiv-chowk')}, then Yellow Line to AIIMS.`,
      `**Kashmere Gate ISBT:** direct on the Yellow Line, no change.`,
      `**Noida and Ghaziabad (Vaishali):** Blue Line to Rajiv Chowk, then the Yellow Line.`,
      `**Gurugram:** direct on the Yellow Line from ${sl('millennium-city-centre-gurugram')}, no change (about 40 minutes).`,
      `**Faridabad and Ballabgarh:** Violet Line to ${sl('kalkaji-mandir')}, Magenta Line to ${sl('hauz-khas')}, then the Yellow Line two stops north to AIIMS. Check your exact route in the [route finder](/route-planner).`,
    ] },
    { h2: 'Safdarjung Hospital, Safdarjung Tomb and Safdarjung Enclave' },
    { p: 'Three different places share the name, and they are not at the same station:' },
    { ul: [
      `**Safdarjung Hospital:** ${sl('aiims')} (Yellow Line), opposite AIIMS.`,
      `**Safdarjung Tomb:** ${sl('jor-bagh')} (Yellow Line), one stop north of Dilli Haat - INA.`,
      `**Safdarjung Enclave:** a residential area; ${sl('green-park')} and ${sl('bhikaji-cama-place')} (Pink Line) are the closest, then a short auto ride.`,
    ] },
    { h2: 'Metro timings for hospital visits' },
    { ul: [
      'The Yellow Line runs from about 5:30 AM to 11:30 PM (see [first and last train on every line](/blogs/delhi-metro-timings-first-last-train)). Trains come every 2–3 minutes at peak time.',
      'OPD queues start early, so many visitors take the first trains. Trains towards Gurugram are lightly crowded before 7:30 AM and get very crowded from about 8:30 AM.',
      'Coming back after 9 PM? Check the last train for your line in the [route finder](/route-planner) with "Later" before you leave the hospital.',
    ] },
    { h2: 'Tips for patients and attendants' },
    { ul: [
      'Use the lifts instead of the stairs or escalators if you are with a patient. Staff at the customer care counter can help passengers who need assistance.',
      'The first coach in the direction of travel is reserved for women, and seats in every coach are reserved for elderly and differently-abled passengers.',
      'A smart card or QR ticket saves time at the busy ticket counters, and a smart card gives 10–20% off. If you will visit for several days, a smart card is worth it.',
      'Carry only what you need: medical files and small bags are fine, but large luggage slows the security check.',
      'Save your return route before you go in, so a tired attendant does not have to work it out late at night.',
    ] },
    { note: 'Share the route with family on WhatsApp: open your route in the [route finder](/route-planner) and tap **Share route**. They get the line, platform and every change in one message.' },
  ],
  faq: [
    { q: 'Which metro station is nearest to AIIMS Delhi?', a: 'AIIMS metro station on the Yellow Line. It is on Aurobindo Marg next to the AIIMS campus, a few minutes\' walk from the main gate.' },
    { q: 'Which metro station is nearest to Safdarjung Hospital?', a: 'Also AIIMS metro station on the Yellow Line. Safdarjung Hospital is directly opposite AIIMS across Aurobindo Marg. Do not confuse it with Safdarjung Tomb, which is near Jor Bagh station.' },
    { q: 'How do I go from New Delhi Railway Station to AIIMS by metro?', a: 'Take the Yellow Line towards Millennium City Centre Gurugram from New Delhi station and get off at AIIMS. It is a direct train of 8 stops, under 20 minutes, and the token fare is ₹32.' },
    { q: 'How do I go from Hazrat Nizamuddin to AIIMS by metro?', a: 'Board the Pink Line at Sarai Kale Khan - Nizamuddin, get off at Dilli Haat - INA and change to the Yellow Line towards Gurugram for one stop to AIIMS. It takes about 25 minutes and costs ₹32.' },
    { q: 'AIIMS metro station kis line par hai?', a: 'AIIMS metro station Yellow Line par hai (Samaypur Badli se Millennium City Centre Gurugram). New Delhi Railway Station se seedhi train hai, koi change nahi, 20 minute se kam aur ₹32 kiraya.' },
  ],
};

const markets = {
  slug: 'sarojini-nagar-lajpat-nagar-ina-market-by-metro',
  category: 'tourist-guide',
  date: '2026-12-22',
  updated: '2026-12-22',
  title: 'Sarojini Nagar, Lajpat Nagar & INA Market by Metro: Nearest Station & Route',
  shortTitle: 'Sarojini, Lajpat & INA by metro',
  description: 'Nearest metro station for Sarojini Nagar, Lajpat Nagar, South Extension and INA markets (all on the Pink Line), with routes, platforms, fares and shopping-day tips.',
  tags: ['Sarojini Nagar', 'Lajpat Nagar', 'INA', 'Shopping', 'Pink Line'],
  body: [
    { p: `Four of Delhi's busiest markets sit on four stations in a row on the ${lineLink('pink')}: ${sl('lajpat-nagar')}, ${sl('south-extension')}, ${sl('dilli-haat-ina')} and ${sl('sarojini-nagar')}. You can shop at all of them in one day and hop between them by metro in a few minutes.` },
    { note: '**Quick answer:** Sarojini Nagar Market → **Sarojini Nagar** station (Pink Line). Lajpat Nagar Central Market → **Lajpat Nagar** (Violet and Pink Line). INA Market and Dilli Haat → **Dilli Haat - INA** (Yellow and Pink Line). From New Delhi or Rajiv Chowk, take the Yellow Line to Dilli Haat - INA and change to the Pink Line.' },
    { h2: 'Nearest metro station for each market' },
    { table: {
      head: ['Market', 'Metro station', 'Lines'],
      rows: [
        ['Sarojini Nagar Market', 'Sarojini Nagar', linesOf('sarojini-nagar')],
        ['INA Market, Dilli Haat INA', 'Dilli Haat - INA', linesOf('dilli-haat-ina')],
        ['South Extension Part 1 & 2', 'South Extension', linesOf('south-extension')],
        ['Lajpat Nagar Central Market', 'Lajpat Nagar', linesOf('lajpat-nagar')],
      ],
    } },
    { h2: 'Sarojini Nagar Market by metro' },
    { p: `Get off at ${sl('sarojini-nagar')} on the Pink Line. The market is a short walk from the station; e-rickshaws wait outside if you are carrying bags. Most people coming from central Delhi change at Dilli Haat - INA, just one stop before.` },
    { route: ['new-delhi', 'sarojini-nagar'] },
    { route: ['anand-vihar', 'sarojini-nagar'] },
    { p: `From Gurugram, take the Yellow Line to Dilli Haat - INA and change to the Pink Line. From Noida, take the Blue Line to Mayur Vihar-I and change to the Pink Line. The [route finder](/route-planner) shows the platform for each change.` },
    { h2: 'Lajpat Nagar Market by metro' },
    { p: `${sl('lajpat-nagar')} is an interchange of the ${lineLink('violet')} and the Pink Line, and the Central Market is a few minutes' walk away. From Kashmere Gate and ITO the Violet Line goes there directly.` },
    { route: ['rajiv-chowk', 'lajpat-nagar'] },
    { route: ['sarai-kale-khan-nizamuddin', 'lajpat-nagar'] },
    { h2: 'INA Market and Dilli Haat by metro' },
    { p: `${sl('dilli-haat-ina')} is on both the ${lineLink('yellow')} and the Pink Line. INA Market and Dilli Haat INA are right next to the station, so this is the easiest of the four to reach from New Delhi Railway Station: a direct Yellow Line train.` },
    { route: ['new-delhi', 'dilli-haat-ina'] },
    { h2: 'One-day shopping trail on the Pink Line' },
    { p: 'Start early at one end and move along the line. Each hop is one station and takes only a few minutes, and the fare for each short trip is the lowest slab.' },
    { ul: [
      `**Morning:** ${sl('lajpat-nagar')}: Central Market for clothes, fabric and home items.`,
      `**Late morning:** one stop to ${sl('south-extension')} for brand showrooms.`,
      `**Lunch:** one more stop to ${sl('dilli-haat-ina')}: food stalls and handicrafts at Dilli Haat, groceries at INA Market.`,
      `**Afternoon and evening:** one stop to ${sl('sarojini-nagar')} for budget fashion. It is liveliest in the evening.`,
    ] },
    { routes: [['lajpat-nagar', 'south-extension'], ['south-extension', 'dilli-haat-ina'], ['dilli-haat-ina', 'sarojini-nagar']] },
    { h2: 'Tips for a shopping day' },
    { ul: [
      'Sarojini Nagar and Lajpat Nagar markets are closed on Mondays (most shops), so plan your visit for another day.',
      'Weekends and the days before festivals and New Year are the most crowded. Weekday mornings are calmest.',
      'Keep your phone and wallet in a front pocket or zipped bag; crowded markets and trains attract pickpockets.',
      'Use a smart card or a QR ticket on your phone. Lots of short hops add up, and a smart card gives 10–20% off.',
      'Big shopping bags are allowed on the metro, but large items slow down security; pack them in one or two bags.',
      `The last trains leave the terminal stations at about 11:30 PM (see [first and last train](/blogs/delhi-metro-timings-first-last-train)).`,
    ] },
  ],
  faq: [
    { q: 'Which metro station is nearest to Sarojini Nagar market?', a: 'Sarojini Nagar station on the Pink Line. From New Delhi or Rajiv Chowk, take the Yellow Line to Dilli Haat - INA and change to the Pink Line for one stop.' },
    { q: 'Which metro station is nearest to Lajpat Nagar market?', a: 'Lajpat Nagar station, an interchange of the Violet Line and the Pink Line. The Central Market is a few minutes\' walk from the station.' },
    { q: 'Which metro station is nearest to INA Market and Dilli Haat?', a: 'Dilli Haat - INA station on the Yellow Line and the Pink Line. Both INA Market and Dilli Haat INA are next to the station.' },
    { q: 'Is Sarojini Nagar market open on Monday?', a: 'Most shops in Sarojini Nagar market are closed on Mondays. Lajpat Nagar Central Market is also closed on Mondays.' },
    { q: 'Sarojini Nagar market ke liye kaun sa metro station hai?', a: 'Sarojini Nagar metro station (Pink Line). New Delhi ya Rajiv Chowk se Yellow Line le kar Dilli Haat - INA par utrein aur Pink Line me ek station aage Sarojini Nagar jaayein.' },
  ],
};

const nizamuddin = {
  slug: 'hazrat-nizamuddin-railway-station-metro-guide',
  category: 'route-guides',
  date: '2026-12-23',
  updated: '2026-12-23',
  title: 'Hazrat Nizamuddin Railway Station by Metro: Nearest Station & Routes (2026)',
  shortTitle: 'Hazrat Nizamuddin by metro',
  description: 'Nearest metro to Hazrat Nizamuddin railway station is Sarai Kale Khan - Nizamuddin (Pink Line). Routes, platforms and fares to New Delhi, the airport, Anand Vihar, Noida and Gurugram.',
  tags: ['Hazrat Nizamuddin', 'Railway station', 'Pink Line', 'Sarai Kale Khan'],
  body: [
    { p: `The metro station for Hazrat Nizamuddin railway station is ${sl('sarai-kale-khan-nizamuddin')} on the ${lineLink('pink')}. Older maps and some signboards call it Hazrat Nizamuddin. It is a short walk from the railway station and right next to the Sarai Kale Khan ISBT bus terminal.` },
    { note: '**Quick answer:** Walk to **Sarai Kale Khan - Nizamuddin** metro station (Pink Line). Anand Vihar and Lajpat Nagar are direct trains. For New Delhi station change to the Yellow Line at Dilli Haat - INA; for Rajiv Chowk and Noida change to the Blue Line at Mayur Vihar-I.' },
    { h2: 'Which platform at Sarai Kale Khan - Nizamuddin' },
    { table: {
      head: ['Going to', 'Platform', 'Train'],
      rows: [
        ['Anand Vihar, Mayur Vihar-I (for Rajiv Chowk and Noida)', st('sarai-kale-khan-nizamuddin').platforms['pink-ring']['-'], 'Pink Line anticlockwise, next stop Mayur Vihar-I'],
        ['Lajpat Nagar, Dilli Haat - INA (for New Delhi, AIIMS, Gurugram), South Campus (for the airport)', st('sarai-kale-khan-nizamuddin').platforms['pink-ring']['+'], 'Pink Line clockwise, next stop Ashram'],
      ],
    } },
    { p: 'The Pink Line is a ring, so trains in both directions eventually go round the city. Pick the direction that reaches your change station soonest; the route cards below already do this.' },
    { h2: 'To New Delhi Railway Station' },
    { route: ['sarai-kale-khan-nizamuddin', 'new-delhi'] },
    { h2: 'To the airport (IGI T3)' },
    { route: ['sarai-kale-khan-nizamuddin', 'igi-airport-t3'] },
    { p: `Take the Pink Line to ${sl('durgabai-deshmukh-south-campus')} and walk to ${sl('dhaula-kuan')} for the ${lineLink('airport')}. The Airport Express needs its own ticket. See the full [New Delhi station to airport guide](/blogs/new-delhi-railway-station-to-airport-by-metro) for the other options.` },
    { h2: 'To Anand Vihar, Noida and Rajiv Chowk' },
    { routes: [['sarai-kale-khan-nizamuddin', 'anand-vihar'], ['sarai-kale-khan-nizamuddin', 'noida-city-centre'], ['sarai-kale-khan-nizamuddin', 'rajiv-chowk']] },
    { h2: 'To Gurugram, Kashmere Gate and other places' },
    { routes: [['sarai-kale-khan-nizamuddin', 'millennium-city-centre-gurugram'], ['sarai-kale-khan-nizamuddin', 'kashmere-gate'], ['sarai-kale-khan-nizamuddin', 'lajpat-nagar'], ['sarai-kale-khan-nizamuddin', 'aiims']] },
    { h2: 'Tips for train passengers' },
    { ul: [
      'If your train arrives late at night, check that your metro is still running: last trains leave the terminal stations at about 11:30 PM (see [first and last train](/blogs/delhi-metro-timings-first-last-train)). Use "Later" in the [route finder](/route-planner) with your arrival time.',
      'Big suitcases are allowed, but use the lifts and avoid the busiest hours (about 8:30–10:30 AM and 5:30–8 PM) if you have a lot of luggage.',
      'Buy a QR ticket on your phone or use a smart card to skip the ticket queue, which gets long when several trains arrive together.',
      `${sl('jangpura')} on the ${lineLink('violet')} is another option on the other side of the tracks, a short auto ride away.`,
      'Going from Hazrat Nizamuddin to New Delhi station for a connecting train? Allow at least an hour in total, including the walk at both ends.',
    ] },
  ],
  faq: [
    { q: 'Which metro station is nearest to Hazrat Nizamuddin railway station?', a: 'Sarai Kale Khan - Nizamuddin on the Pink Line (formerly shown as Hazrat Nizamuddin). It is a short walk from the railway station and next to Sarai Kale Khan ISBT.' },
    { q: 'How do I go from Hazrat Nizamuddin to New Delhi Railway Station by metro?', a: 'Take the Pink Line from Sarai Kale Khan - Nizamuddin to Dilli Haat - INA and change to the Yellow Line towards Samaypur Badli for New Delhi. It takes about 40 minutes and the token fare is ₹43.' },
    { q: 'How do I go from Hazrat Nizamuddin to the airport by metro?', a: 'Take the Pink Line to Durgabai Deshmukh South Campus, walk to Dhaula Kuan and take the Airport Express to IGI Airport T3. The Airport Express needs a separate ticket.' },
    { q: 'Is there a direct metro from Hazrat Nizamuddin to Anand Vihar?', a: 'Yes. The Pink Line runs directly from Sarai Kale Khan - Nizamuddin to Anand Vihar in about 22 minutes, with no change.' },
    { q: 'Hazrat Nizamuddin station se metro kaise pakde?', a: 'Railway station se paidal Sarai Kale Khan - Nizamuddin metro station (Pink Line) jaayein. Anand Vihar aur Lajpat Nagar ke liye seedhi train hai. New Delhi station ke liye Dilli Haat - INA par Yellow Line me badlein.' },
  ],
};

const partyAreas = {
  slug: 'new-year-party-places-gurugram-delhi-noida-nearest-metro',
  category: 'tourist-guide',
  date: '2026-12-31',
  updated: '2026-12-31',
  title: 'New Year Party & Club Areas in Gurugram, Delhi, Noida: Nearest Metro Station',
  shortTitle: 'Party areas & nearest metro',
  description: 'Cyber Hub, Golf Course Road, Sector 29, Sector 40, Hauz Khas Village, CP, Aerocity and Noida Sector 18: the nearest metro station for each party area, routes, last trains and getting home.',
  tags: ["New Year's Eve", 'Gurugram', 'Cyber Hub', 'Nightlife', 'Noida', 'Delhi'],
  body: [
    { p: `Planning a New Year's Eve party in Gurugram, Delhi or Noida? The big party areas are all close to a metro station, so you can skip the traffic and the parking hunt on the way there. This guide lists each area with its nearest station and a ready route, with **Gurugram first** because Cyber Hub and Golf Course Road draw the biggest crowds.` },
    { note: '**Quick answer:** Cyber Hub → **Cyber City** (Rapid Metro, about 300 m). Golf Course Road → **Sector 42-43 to Sector 55-56** (Rapid Metro). MG Road malls → **MG Road** (Yellow Line). Sector 29 → **IFFCO Chowk** or **Millennium City Centre Gurugram**. Sector 40 → **Millennium City Centre Gurugram**. Hauz Khas Village → **Green Park** or **Hauz Khas**. Connaught Place → **Barakhamba Road / Janpath / Patel Chowk** (avoid Rajiv Chowk after 9 PM). Noida → **Noida Sector 18**.' },
    { note: "**Update, 31 December 2026 (evening):** according to news reports, Gurugram Police's special traffic and security arrangements run from **4 PM on 31 December to 2 AM on 1 January**, with about 4,240 police and 96 checkpoints. Cyber Hub, MG Road, Golf Course Road and Sector 29 are listed as the crowd spots, so expect slow roads there and take the metro in. In Noida, Sector 18 traffic diversions start from 2 PM and cars must use the multilevel parking. In Delhi, Connaught Place is closed to vehicles from 7 PM (Delhi Traffic Police)." },
    { note: "**Getting home after midnight:** the metro does not usually run all night on 31 December. Last Delhi Metro trains leave the terminal stations at about 11:30 PM, the Rapid Metro runs until about midnight and the Noida Aqua Line stops around 10 PM. Use the metro to get there, and plan a cab or a sober driver for the way back. See the [New Year's Eve metro guide](/blogs/delhi-metro-new-year-eve-31-december-timings) for the Rajiv Chowk exit rule." },

    { h2: 'Gurugram party areas and the nearest metro' },
    { table: {
      head: ['Party area', 'Nearest metro station', 'Line'],
      rows: [
        ['Cyber Hub (DLF Cyber City)', `${sl('cyber-city')} (about 300 m)`, 'Rapid Metro'],
        ['Golf Course Road bars & hotels', `${sl('sector-42-43')}, ${sl('sector-53-54')}, ${sl('sector-54-chowk')}, ${sl('sector-55-56')}`, 'Rapid Metro'],
        ['MG Road malls & restaurants', `${sl('mg-road')}`, 'Yellow Line'],
        ['Sector 29 & Leisure Valley', `${sl('iffco-chowk')} or ${sl('millennium-city-centre-gurugram')}, then a short auto ride`, 'Yellow Line'],
        ['Sector 40 clubs & cafes', `${sl('millennium-city-centre-gurugram')}, then a short auto ride`, 'Yellow Line'],
        ['DLF Phase 2 & 3 offices area', `${sl('dlf-phase-2')}, ${sl('dlf-phase-3')}, ${sl('moulsari-avenue')}`, 'Rapid Metro'],
      ],
    } },

    { h2: 'Cyber Hub: Cyber City Rapid Metro station' },
    { p: `Cyber Hub is Gurugram's busiest party street, with dozens of pubs, bars and restaurants in one walkable lane. The nearest station is ${sl('cyber-city')} on the ${lineLink('rapid')}, about 300 m away; ${sl('dlf-phase-2')} is the next closest at under 1 km. See the [Cyber Hub page](/places/cyber-hub-gurugram) for more.` },
    { p: `From Delhi, take the Yellow Line to ${sl('sikanderpur')} and change to the Rapid Metro there. The Rapid Metro is priced separately from Delhi Metro, so keep your smart card topped up or buy a separate ticket at Sikanderpur.` },
    { routes: [['rajiv-chowk', 'cyber-city'], ['hauz-khas', 'cyber-city'], ['noida-sector-18', 'cyber-city'], ['new-delhi', 'cyber-city']] },

    { h2: 'Golf Course Road: Rapid Metro all the way' },
    { p: `The rooftop bars, hotel parties and restaurants along Golf Course Road sit on the southern loop of the ${lineLink('rapid')}. Get off at ${sl('sector-42-43')}, ${sl('sector-53-54')}, ${sl('sector-54-chowk')} or ${sl('sector-55-56')}, whichever is closest to your venue, then walk or take a short auto ride.` },
    { routes: [['rajiv-chowk', 'sector-53-54'], ['millennium-city-centre-gurugram', 'sector-54-chowk']] },

    { h2: 'Sector 29 and Sector 40: Yellow Line, then a short auto' },
    { p: `**Sector 29** is one of Gurugram's oldest party hubs, with clubs, pubs and restaurants around the Leisure Valley area. It sits between ${sl('iffco-chowk')} and ${sl('millennium-city-centre-gurugram')} on the ${lineLink('yellow')}; get off at either and take a short auto or cab ride to your venue.` },
    { p: `**Sector 40** has a growing number of clubs and cafes. The closest station is ${sl('millennium-city-centre-gurugram')}, the last stop of the Yellow Line, followed by a short auto ride. Autos and cabs wait outside the station, but expect a queue late at night on 31 December.` },
    { routes: [['rajiv-chowk', 'millennium-city-centre-gurugram'], ['kashmere-gate', 'iffco-chowk'], ['hauz-khas', 'millennium-city-centre-gurugram']] },

    { h2: 'MG Road malls' },
    { p: `The malls along MG Road have restaurants and party venues and are right next to ${sl('mg-road')} on the ${lineLink('yellow')}, two stops before Millennium City Centre Gurugram.` },
    { routes: [['rajiv-chowk', 'mg-road']] },

    { h2: 'Delhi party areas and the nearest metro' },
    { table: {
      head: ['Party area', 'Nearest metro station', 'Line'],
      rows: [
        ['Connaught Place (CP)', `${sl('barakhamba-road')}, ${sl('janpath')}, ${sl('patel-chowk')} (under 1 km)`, 'Blue / Violet / Yellow'],
        ['Hauz Khas Village', `${sl('green-park')} (about 1.4 km) or ${sl('hauz-khas')} (about 1.6 km)`, 'Yellow / Magenta'],
        ['Aerocity hotels', `${sl('delhi-aerocity')}`, 'Airport Express'],
        ['Khan Market', `${sl('khan-market')} (about 300 m)`, 'Violet Line'],
        ['Saket malls (Select Citywalk area)', `${sl('saket')} or ${sl('malviya-nagar')}, then a short walk or auto`, 'Yellow Line'],
        ['Rajouri Garden main market', `${sl('rajouri-garden')}`, 'Blue / Pink'],
        ['Greater Kailash M-Block market', `${sl('greater-kailash')} or ${sl('kailash-colony')}, then a short auto ride`, 'Magenta / Violet'],
      ],
    } },
    { p: `**Connaught Place** has the most crowds on 31 December. In past years ${sl('rajiv-chowk')} stopped allowing exits from about 9 PM, so get off at Barakhamba Road, Janpath or Patel Chowk and walk in. CP roads are also closed to cars from the evening.` },
    { p: `**Hauz Khas Village** is about 1.4 km from ${sl('green-park')} and 1.6 km from ${sl('hauz-khas')}: a 20-minute walk or a quick auto. See the [Hauz Khas Village page](/places/hauz-khas-village).` },
    { p: `**Aerocity** hotel parties are next to ${sl('delhi-aerocity')} on the ${lineLink('airport')}, which needs its own ticket and runs fast from New Delhi.` },
    { routes: [['noida-city-centre', 'barakhamba-road'], ['millennium-city-centre-gurugram', 'green-park'], ['new-delhi', 'delhi-aerocity'], ['dwarka-sector-21', 'rajouri-garden']] },

    { h2: 'Noida party areas and the nearest metro' },
    { table: {
      head: ['Party area', 'Nearest metro station', 'Line'],
      rows: [
        ['Sector 18 market', `${sl('noida-sector-18')} (about 400 m)`, 'Blue Line'],
        ['DLF Mall of India', `${sl('noida-sector-18')} (about 600 m)`, 'Blue Line'],
        ['Sector 38A (Worlds of Wonder area)', `${sl('noida-sector-18')} (about 800 m) or ${sl('botanical-garden')} (about 900 m)`, 'Blue / Magenta'],
      ],
    } },
    { p: `Noida's party crowd heads to Sector 18 and the malls around it, all within walking distance of ${sl('noida-sector-18')} on the ${lineLink('blue')}. From Greater Noida, remember that the ${lineLink('aqua')} stops around 10 PM and needs a separate Noida Metro ticket.` },
    { routes: [['rajiv-chowk', 'noida-sector-18'], ['millennium-city-centre-gurugram', 'noida-sector-18'], ['pari-chowk', 'noida-sector-18']] },

    { h2: 'Tips for a safe New Year night' },
    { ul: [
      '**Go early, come back by cab:** trains get very crowded after 7 PM, and most lines stop before midnight.',
      '**Top up your smart card before you leave.** Token and QR queues are very long on 31 December, and Rapid Metro, Airport Express and Noida Aqua Line are priced separately.',
      '**Never drink and drive.** Police run heavy checks across Delhi, Gurugram and Noida on New Year\'s Eve. Book a cab or choose a sober driver.',
      '**Expect cab surge after midnight.** Walking 10 minutes away from the busiest spot (Cyber Hub, CP) often gets a cab faster.',
      '**Share your route** with friends on WhatsApp from the [route finder](/route-planner), so everyone knows the line and the station to meet at.',
    ] },
    { note: 'Plan your exact trip in the [route finder](/route-planner): type the area name (for example "Cyber Hub" or "Hauz Khas Village") and it picks the nearest station for you. More places are listed on [places to visit by metro](/places).' },
  ],
  faq: [
    { q: 'Which metro station is nearest to Cyber Hub Gurugram?', a: 'Cyber City station on the Rapid Metro, about 300 m from Cyber Hub. From Delhi, take the Yellow Line to Sikanderpur and change to the Rapid Metro.' },
    { q: 'Which metro station is nearest to Hauz Khas Village?', a: 'Green Park (Yellow Line) is about 1.4 km away and Hauz Khas (Yellow and Magenta Lines) about 1.6 km. Walk about 20 minutes or take an auto.' },
    { q: 'Which metro station is nearest to Sector 29 Gurugram?', a: 'Sector 29 lies between IFFCO Chowk and Millennium City Centre Gurugram, both on the Yellow Line. Get off at either and take a short auto or cab ride to your venue.' },
    { q: 'Which metro station is nearest to Sector 40 Gurugram?', a: 'Millennium City Centre Gurugram, the last station of the Yellow Line, followed by a short auto ride.' },
    { q: 'Which metro station is best for Golf Course Road, Gurugram?', a: 'The Rapid Metro runs along Golf Course Road with stations at Sector 42-43, Sector 53-54, Sector 54 Chowk and Sector 55-56. Pick the one closest to your venue.' },
    { q: 'Will the metro run after midnight on New Year\'s Eve?', a: 'Not usually. Last Delhi Metro trains leave terminal stations at about 11:30 PM, the Rapid Metro runs until about midnight and the Noida Aqua Line stops around 10 PM. Plan a cab for the way back.' },
    { q: 'Which metro station is nearest to Sector 18 Noida market?', a: 'Noida Sector 18 on the Blue Line, about 400 m from the market. DLF Mall of India is about 600 m from the same station.' },
    { q: 'Gurugram me New Year party ke liye kaunsa metro station sabse paas hai?', a: 'Cyber Hub ke liye Cyber City (Rapid Metro), Golf Course Road ke liye Sector 53-54 ya Sector 54 Chowk (Rapid Metro), MG Road malls ke liye MG Road, Sector 29 ke liye IFFCO Chowk ya Millennium City Centre, aur Sector 40 ke liye Millennium City Centre (sab Yellow Line). Delhi se Sikanderpur par Yellow Line se Rapid Metro me change karein. Wapsi ke liye cab plan karein.' },
  ],
};

const HANDWRITTEN = [partyAreas, nizamuddin, markets, aiims, newYearEve, fareChart, tickets, timings, pinkRing, interchangeGuide, airport, tourist, renamed, noidaGurugram, anandVihar];

/** Rough reading time from the text in the body. */
function readMinutes(post) {
  const text = JSON.stringify(post.body) + JSON.stringify(post.faq || []);
  const stationWords = post.body.filter(b => b.stations).length * 120;
  return Math.max(2, Math.round((text.split(/\s+/).length + stationWords) / 200));
}

export const POSTS = [...HANDWRITTEN, ...LINE_GUIDES].map(p => ({
  date: REVIEWED_ON,
  updated: REVIEWED_ON,
  ...p,
  readMinutes: readMinutes(p),
}));

export const POST_BY_SLUG = Object.fromEntries(POSTS.map(p => [p.slug, p]));
export { BLOG_CATEGORIES };

export function postsInCategory(id) {
  return POSTS.filter(p => p.category === id);
}

/** Related posts: same category first, then others sharing a station or line link. */
export function relatedPosts(post, limit = 4) {
  const same = POSTS.filter(p => p.slug !== post.slug && p.category === post.category);
  const rest = POSTS.filter(p => p.slug !== post.slug && p.category !== post.category);
  return [...same.slice(0, limit - 1), ...rest].slice(0, limit);
}

/** Headings for the table of contents. */
export function headings(post) {
  return post.body.filter(b => b.h2).map(b => ({ id: anchor(b.h2), text: b.h2 }));
}

export function anchor(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Used by tests to guarantee every service is covered by a line guide.
export const COVERED_LINES = new Set(LINE_GUIDES.map(g => g.line));
export const ALL_LINES = new Set(SERVICES.map(s => s.line));
