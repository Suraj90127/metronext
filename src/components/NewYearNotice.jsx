import Link from 'next/link';
import HideAfter from './HideAfter';

// Seasonal strip for route and station pages, shown on 31 Dec and 1 Jan and gone from midnight starting 2 Jan (IST).
// Pages rendered after the cutoff leave it out; older static HTML is hidden in the browser by HideAfter.
// Delete this file, HideAfter.jsx and the two uses (route and station pages) after 2 Jan.
const HIDE_AFTER = Date.parse('2027-01-02T00:00:00+05:30');

// Stations around Connaught Place get the CP-specific line.
const CP = new Set(['rajiv-chowk', 'barakhamba-road', 'janpath', 'patel-chowk']);

export default function NewYearNotice({ stationIds = [] }) {
  if (Date.now() > HIDE_AFTER) return null;
  const nearCP = stationIds.some(id => CP.has(id));
  const rajiv = stationIds.includes('rajiv-chowk');
  return (
    <HideAfter until={HIDE_AFTER}>
      <div className="mb-4 mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-bold">🎉 New Year metro update (31 Dec – 1 Jan)</p>
        <p className="mt-1">
          {rajiv
            ? 'On 31 Dec, Rajiv Chowk exits may close from about 9 PM (entry stays open); get off at Barakhamba Road, Janpath or Patel Chowk instead. '
            : nearCP
              ? 'On 31 Dec, Connaught Place is closed to vehicles from 7 PM and Rajiv Chowk exits may close from about 9 PM; Barakhamba Road, Janpath and Patel Chowk are the stations to use. '
              : ''}
          Last trains leave the terminal stations at about 11:30 PM (Noida Aqua Line about 10 PM); trains do not usually run all night. On 1 Jan trains usually run the normal timetable.{' '}
          <Link href="/blogs/delhi-metro-new-year-eve-31-december-timings" className="font-semibold text-blue-700 underline">New Year metro timings</Link>
          {' · '}
          <Link href="/blogs/new-year-party-places-gurugram-delhi-noida-nearest-metro" className="font-semibold text-blue-700 underline">Party areas &amp; nearest metro</Link>
        </p>
      </div>
    </HideAfter>
  );
}
