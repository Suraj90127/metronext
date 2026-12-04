// Time-of-day helpers for Delhi (IST, UTC+5:30): service hours, typical train frequency, Sunday/holiday fares.
// Frequencies and hours are typical published values, not a live timetable.

const IST_OFFSET_MIN = 330;

/** Current (or given) moment as an IST wall-clock object. */
export function istParts(date = new Date()) {
  const ist = new Date(date.getTime() + (IST_OFFSET_MIN + date.getTimezoneOffset()) * 60000);
  return {
    year: ist.getFullYear(),
    month: ist.getMonth() + 1,
    day: ist.getDate(),
    weekday: ist.getDay(), // 0 = Sunday
    minutes: ist.getHours() * 60 + ist.getMinutes(),
  };
}

/** National holidays on which DMRC charges Sunday fares. */
const NATIONAL_HOLIDAYS = ['01-26', '08-15', '10-02'];

export function isSundayFareDay(parts) {
  const md = `${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;
  return parts.weekday === 0 || NATIONAL_HOLIDAYS.includes(md);
}

/** DMRC peak hours (Mon–Sat): 8–11 AM and 5–9 PM. */
export function isPeak(parts) {
  if (parts.weekday === 0) return false;
  const m = parts.minutes;
  return (m >= 480 && m < 660) || (m >= 1020 && m < 1260);
}

/** Smart card off-peak discount window: before 8 AM, 12–5 PM, after 9 PM (all days). */
export function isOffPeakDiscount(parts) {
  const m = parts.minutes;
  return m < 480 || (m >= 720 && m < 1020) || m >= 1260;
}

/** Approximate service hours per line, minutes after midnight [first, last departure]. */
export const SERVICE_HOURS = {
  red: [330, 1410], yellow: [330, 1410], blue: [330, 1410], green: [330, 1410], violet: [330, 1410],
  pink: [330, 1410], magenta: [330, 1410], grey: [360, 1380], airport: [285, 1410],
  aqua: [360, 1320], rapid: [365, 1440],
};

/** Temporary changes announced by the operator: [serviceId, fromDate, toDate (inclusive, approx), hours, note]. */
export const TEMPORARY_NOTICES = [
  {
    service: 'magenta-north',
    from: '2026-11-21',
    to: '2026-12-31',
    hours: [420, 1320],
    note: 'Deepali Chowk–Majlis Park section runs 7:00 AM–10:00 PM (from 21 Nov 2026, for about a month) during integration work for the Krishna Park Extension–Deepali Chowk stretch.',
  },
];

function isoDate(parts) {
  return `${parts.year}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;
}

export function activeNotices(serviceIds, parts) {
  const d = isoDate(parts);
  return TEMPORARY_NOTICES.filter(n => serviceIds.includes(n.service) && d >= n.from && d <= n.to);
}

/** Typical peak headway in minutes per line. */
export const PEAK_HEADWAY = { yellow: 2.5, blue: 3, red: 4, violet: 4, pink: 5, magenta: 5, green: 6, grey: 8, airport: 10, aqua: 7.5, rapid: 5 };

/** Typical minutes between trains on a line at the given IST time. */
export function headway(lineKey, parts) {
  const base = PEAK_HEADWAY[lineKey] ?? 5;
  const m = parts.minutes;
  let factor;
  if (isPeak(parts)) factor = 1;
  else if (m < 420 || m >= 1320) factor = 2.6; // before 7 AM / after 10 PM
  else factor = 1.6;
  if (parts.weekday === 0) factor *= 1.3;
  return Math.max(2, Math.round(base * factor * 2) / 2);
}

/** Whether a line is running at the given IST time, honouring temporary notices. */
export function isRunning(lineKey, parts, serviceId) {
  let [first, last] = SERVICE_HOURS[lineKey] || [330, 1410];
  if (serviceId) {
    const n = activeNotices([serviceId], parts)[0];
    if (n) [first, last] = n.hours;
  }
  return parts.minutes >= first && parts.minutes <= last;
}

export function formatClock(totalMinutes) {
  const m = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60), mm = m % 60;
  const ampm = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${String(mm).padStart(2, '0')} ${ampm}`;
}

export function formatDuration(min) {
  const m = Math.round(min);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} hr ${m % 60 ? `${m % 60} min` : ''}`.trim();
}

/** Greeting and theme hint by IST time of day. */
export function dayPeriod(parts) {
  const m = parts.minutes;
  if (m < 300) return { key: 'night', greeting: 'Late night travel' };
  if (m < 720) return { key: 'morning', greeting: 'Good morning' };
  if (m < 1020) return { key: 'afternoon', greeting: 'Good afternoon' };
  if (m < 1200) return { key: 'evening', greeting: 'Good evening' };
  return { key: 'night', greeting: 'Good evening' };
}
