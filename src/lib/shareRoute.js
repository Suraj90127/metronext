// Builds the link and the WhatsApp-friendly message used to share a planned route.
// Pure functions: used by the planner UI and covered by tests/metro.test.mjs.

const platformText = p => String(p).replace('/', ' or ');

function directionText(leg) {
  if (leg.circular && leg.line === 'pink') return `${leg.direction === '+' ? 'clockwise' : 'anticlockwise'} ("${leg.direction}" train), next stop ${leg.nextStation}`;
  if (leg.circular) return `loop train, next stop ${leg.nextStation}`;
  return `towards *${[].concat(leg.towards).join(' / ')}*`;
}

/** Which of the planner's options a route is, as used in the ?via= query. */
export function routeOption(route) {
  return route.modes.includes('fastest') ? 'fastest' : 'fewest';
}

/**
 * Link that opens the same route already planned. The route page renders it
 * server-side; ?via picks the option, ?shared shows the "shared with you" note,
 * and #journey-result scrolls straight to the steps.
 */
export function shareLink(origin, result, route) {
  const q = new URLSearchParams({ shared: '1' });
  if (route && routeOption(route) === 'fewest') q.set('via', 'fewest');
  return `${origin}/route/${result.from.id}-to-${result.to.id}?${q}#journey-result`;
}

export function fareText(fare) {
  if (!fare?.token) return 'Separate ticket';
  if (fare.complete === false) return `₹${fare.token} + separate ticket`;
  return `₹${fare.token}${fare.tickets > 1 ? ` (${fare.tickets} tickets)` : ''}`;
}

// Colour marker per line, so each step reads like the metro map. Kept to widely supported emoji.
export const LINE_EMOJI = {
  red: '🔴', yellow: '🟡', blue: '🔵', green: '🟢', violet: '🟣', pink: '🌸',
  magenta: '🟪', grey: '⚪', airport: '🟠', aqua: '🔷', rapid: '🟦',
};
const dot = line => LINE_EMOJI[line] || '🚇';
const RULE = '━━━━━━━━━━━━━━━';
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** Lines in order, e.g. "🔵 Blue ➜ 🟡 Yellow". */
function lineSummary(rides) {
  return rides.map(r => `${dot(r.line)} ${r.lineName.replace(/ \(.*\)$/, '').replace(/ Line$/, '')}`).join(' ➜ ');
}

/** Step-by-step route message, laid out for WhatsApp (*bold*, _italic_, one fact per line). */
export function shareMessage(result, route, link) {
  const rides = route.legs.filter(l => l.type === 'ride');
  const changes = route.interchanges;
  const out = [
    '🚇 *DELHI METRO ROUTE*',
    RULE,
    `🟢 *From:* ${result.from.name}`,
    `📍 *To:* ${result.to.name}`,
    '',
    `⏱ *${route.totalMinutes} min*  •  🔁 *${changes ? plural(changes, 'change', 'changes') : 'No change'}*  •  🎟 *${fareText(route.fare)}*`,
    `🛤 ${lineSummary(rides)}`,
    RULE,
  ];
  let step = 0;
  route.legs.forEach((leg, i) => {
    if (leg.type === 'ride') {
      step += 1;
      const last = !route.legs.slice(i + 1).some(l => l.type === 'ride');
      out.push('', `*STEP ${step}*  ${dot(leg.line)} *${leg.lineName.toUpperCase()}*`);
      out.push(`▸ Board at *${leg.from}*`);
      if (leg.boardPlatform) out.push(`▸ Platform *${platformText(leg.boardPlatform)}*`);
      out.push(`▸ Train ${directionText(leg)}`);
      out.push(`▸ Ride *${plural(leg.stops, 'stop', 'stops')}* (~${leg.minutes} min)`);
      out.push(`▸ Get off at *${leg.to}* ${last ? '🏁' : ''}`.trimEnd());
    } else if (leg.type === 'interchange') {
      const next = route.legs[i + 1];
      const prev = route.legs[i - 1];
      const platform = next?.boardPlatform ? ` · Platform ${platformText(next.boardPlatform)}` : '';
      out.push('', `🔄 *CHANGE TRAIN at ${leg.at}*`);
      out.push(leg.sameLine
        ? `     Same line, next train${platform}`
        : `     ${dot(prev?.line)} ${leg.fromLine} ➜ ${dot(next?.line)} ${leg.toLine}${platform}`);
      out.push(`     _~${leg.minutes} min walk inside the station_`);
    } else if (leg.type === 'walk') {
      out.push('', `🚶 *WALK* from ${leg.from} to ${leg.to}`, `     _~${leg.minutes} min${leg.note ? ` · ${leg.note}` : ''}_`);
    }
  });
  const fareParts = route.fare?.parts || [];
  const separate = fareParts.filter(p => p.token == null).map(p => p.label);
  if (fareParts.length > 1) out.push('', `⚠️ *${fareParts.length} tickets:* ${fareParts.map(p => `${p.label} ${p.token != null ? `₹${p.token}` : '(buy at the station)'}`).join(' + ')}`);
  else if (separate.length) out.push('', `⚠️ Buy a separate ticket for ${separate.join(' and ')}.`);
  out.push('', RULE, '📲 *See every station & platform:*', link, '', '_Shared via MyDelhi Metro_');
  return out.join('\n');
}

export function whatsappUrl(text) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
