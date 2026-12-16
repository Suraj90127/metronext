'use client';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpDown, CircleDot, Clock3, History, MapPin, MessageCircle, Search, Share2, Users, X } from 'lucide-react';
import StationPicker from './StationPicker';
import { trackEvent } from '../../lib/analytics';
import JourneyResult from './JourneyResult';
import ShareSheet from './ShareSheet';
import { routeOption, shareLink, shareMessage, whatsappUrl } from '../../lib/shareRoute';
import { getStation } from '../../lib/metro/network';
import { planJourney } from '../../lib/metro/router';
import { dayPeriod, formatClock, isOffPeakDiscount, isPeak, isSundayFareDay, istParts } from '../../lib/metro/time';

const RECENT_KEY = 'metronext.recentJourneys';

function readRecent() {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]').filter(r => getStation(r.from) && getStation(r.to)); } catch { return []; }
}

function saveRecent(from, to) {
  try {
    const list = [{ from, to }, ...readRecent().filter(r => !(r.from === from && r.to === to))].slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    return list;
  } catch { return []; }
}

function hhmmToMinutes(v) {
  const [h, m] = v.split(':').map(Number);
  return h * 60 + m;
}

/** Live IST clock line, rendered only after mount to avoid hydration mismatch. */
function NowBar({ parts }) {
  if (!parts) return <div className="h-5" />;
  const period = dayPeriod(parts);
  const sunday = isSundayFareDay(parts);
  const status = parts.minutes < 330 || parts.minutes > 1410
    ? 'Metro is closed now — first trains from about 5:30 AM'
    : isPeak(parts) ? 'Peak hours — trains every 2–5 min' : 'Off-peak — trains every 4–8 min';
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 sm:text-sm">
      <span className="hidden font-semibold text-slate-800 sm:inline">{period.greeting}</span>
      <span className="font-semibold text-slate-800 sm:font-normal sm:text-slate-600">{formatClock(parts.minutes)}</span>
      <span className="hidden sm:inline">·</span>
      <span>{status}</span>
      {sunday && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">Sunday/holiday fares today</span>}
      {isOffPeakDiscount(parts) && <span className="hidden rounded-full sm:inline bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-800">Smart card off-peak discount</span>}
    </p>
  );
}

export default function JourneyPlanner({ initialFrom = null, initialTo = null, initialResult = null, heading = 'Plan your metro journey', compact = false }) {
  const [from, setFrom] = useState(() => getStation(initialFrom));
  const [to, setTo] = useState(() => getStation(initialTo));
  const [when, setWhen] = useState('now');
  const [customTime, setCustomTime] = useState('09:00');
  const [result, setResult] = useState(initialResult);
  const [routeIndex, setRouteIndex] = useState(0);
  const [error, setError] = useState('');
  const [nowParts, setNowParts] = useState(null);
  const [recent, setRecent] = useState([]);
  const [liveTimes, setLiveTimes] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [sharedWithYou, setSharedWithYou] = useState(false);
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setNowParts(istParts());
    setRecent(readRecent());
    const t = setInterval(() => setNowParts(istParts()), 30000);
    return () => clearInterval(t);
  }, []);

  const run = useCallback((a, b, opts = {}) => {
    if (!a || !b) { setError('Choose both stations from the list.'); return null; }
    if (a.id === b.id) { setError('Pick two different stations.'); return null; }
    const startMinutes = when === 'now' ? undefined : hhmmToMinutes(customTime);
    const res = planJourney(a.id, b.id, { startMinutes });
    if (!res.ok) { setError(res.error); return null; }
    setError('');
    setResult(res);
    setRouteIndex(0);
    setLiveTimes(true);
    if (!opts.silent) {
      setRecent(saveRecent(a.id, b.id));
      const best = res.routes[0];
      trackEvent('route_search', { from_station: a.id, to_station: b.id, route: `${a.id}-to-${b.id}`, interchanges: best?.interchanges, depart: when });
    }
    return res;
  }, [when, customTime]);

  // Re-plan server-rendered routes for the visitor's current time. A shared link
  // (?shared=1&via=fewest) reopens the exact option the sender picked.
  useEffect(() => {
    setOrigin(window.location.origin);
    const q = new URLSearchParams(window.location.search);
    if (initialResult && from && to) {
      const res = run(from, to, { silent: true });
      if (res && q.get('via') === 'fewest') {
        const i = res.routes.findIndex(r => r.modes.includes('fewest-changes'));
        if (i >= 0) setRouteIndex(i);
      }
      if (q.get('shared') === '1') {
        setSharedWithYou(true);
        trackEvent('shared_route_open', { route: `${from.id}-to-${to.id}` });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = e => {
    e.preventDefault();
    const res = run(from, to);
    if (res && typeof window !== 'undefined') {
      const target = document.getElementById('journey-result');
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  };

  const swap = () => { setFrom(to); setTo(from); };

  const routeUrl = useMemo(() => (result ? `/route/${result.from.id}-to-${result.to.id}` : null), [result]);

  const selectedRoute = result?.routes[routeIndex] ?? result?.routes[0];
  const share = useMemo(() => {
    if (!result || !selectedRoute) return null;
    const link = shareLink(origin || 'https://mydelhimetro.in', result, selectedRoute);
    return { link, message: shareMessage(result, selectedRoute, link), title: `${result.from.name} to ${result.to.name} metro route` };
  }, [result, selectedRoute, origin]);

  const onShared = useCallback(method => {
    if (!result || !selectedRoute) return;
    trackEvent('share_route', { route: `${result.from.id}-to-${result.to.id}`, option: routeOption(selectedRoute), method });
  }, [result, selectedRoute]);
  const closeShare = useCallback(() => setShareOpen(false), []);

  return (
    <div className="space-y-5">
      <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:rounded-3xl shadow-slate-900/5 backdrop-blur md:p-6" aria-label="Metro route finder">
        {heading && <h2 className="mb-1 text-xl font-bold text-slate-900 md:text-2xl">{heading}</h2>}
        <NowBar parts={nowParts} />
        <div className="relative mt-3 grid items-end gap-2 md:mt-4 md:grid-cols-[1fr_auto_1fr] md:gap-3">
          <StationPicker label="From" value={from} onChange={setFrom} placeholder="Enter pickup station" overlayAction icon={<CircleDot className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />} />
          <button type="button" onClick={swap} className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-md hover:bg-slate-50 md:static md:mx-auto md:mb-2 md:translate-y-0 md:shadow-sm" aria-label="Swap stations">
            <ArrowUpDown className="h-4 w-4 md:rotate-90" />
          </button>
          <StationPicker label="To" value={to} onChange={setTo} placeholder="Enter drop station" overlayAction icon={<MapPin className="h-5 w-5 shrink-0 text-red-500" aria-hidden="true" />} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3 md:mt-4">
          <fieldset className="flex shrink-0 items-center gap-1 rounded-xl bg-slate-100 p-1 text-sm">
            <legend className="sr-only">Departure time</legend>
            {['now', 'later'].map(v => (
              <label key={v} className={`cursor-pointer rounded-lg px-2.5 py-1.5 font-medium sm:px-3 ${when === v ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>
                <input type="radio" name="when" value={v} checked={when === v} onChange={() => setWhen(v)} className="sr-only" />
                <span className="sm:hidden">{v === 'now' ? 'Now' : 'Later'}</span><span className="hidden sm:inline">{v === 'now' ? 'Leave now' : 'Leave at'}</span>
              </label>
            ))}
          </fieldset>
          {when === 'later' && (
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <Clock3 className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              <span className="sr-only">Departure time (IST)</span>
              <input type="time" value={customTime} onChange={e => setCustomTime(e.target.value)} className="rounded-lg border border-slate-200 px-2 py-1.5" />
            </label>
          )}
          <button type="submit" className="order-last inline-flex min-w-[8.5rem] flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-base sm:order-none sm:ml-auto sm:flex-none sm:px-6 font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/30">
            <Search className="h-5 w-5" aria-hidden="true" /> Find route
          </button>
        </div>
        {error && <p className="mt-3 text-sm font-medium text-red-600" role="alert">{error}</p>}
        {!compact && recent.length > 0 && !result && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <History className="h-4 w-4 text-slate-400" aria-hidden="true" />
            {recent.map(r => {
              const a = getStation(r.from), b = getStation(r.to);
              return (
                <button key={`${r.from}-${r.to}`} type="button" className="rounded-full border border-slate-200 px-3 py-1 text-slate-700 hover:bg-slate-50"
                  onClick={() => { setFrom(a); setTo(b); run(a, b); }}>
                  {a.name} → {b.name}
                </button>
              );
            })}
          </div>
        )}
      </form>

      {result && (
        <section id="journey-result" aria-live="polite" className="scroll-mt-20 space-y-3 md:scroll-mt-24 md:space-y-4 md:rounded-3xl md:bg-slate-50 md:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900 md:text-xl">{result.from.name} → {result.to.name}</h2>
            <div className="flex items-center gap-2">
              {routeUrl && <Link href={routeUrl} className="text-sm font-medium text-blue-700 hover:underline">Route page</Link>}
              <button type="button" onClick={() => setShareOpen(true)} className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm shadow-green-600/30 hover:bg-[#1ebe5b]">
                <Share2 className="h-4 w-4" aria-hidden="true" />Share route
              </button>
            </div>
          </div>
          {result.routes.length > 1 && (
            <div role="tablist" aria-label="Route options" className="flex gap-2">
              {result.routes.map((r, i) => (
                <button key={r.signature} role="tab" aria-selected={routeIndex === i} type="button" onClick={() => setRouteIndex(i)}
                  className={`rounded-xl border px-4 py-2 text-left text-sm ${routeIndex === i ? 'border-blue-600 bg-blue-50 text-blue-900' : 'border-slate-200 bg-white text-slate-700'}`}>
                  <span className="block font-semibold">{r.modes.includes('fastest') ? 'Fastest' : 'Fewest changes'}</span>
                  <span className="block text-xs">{r.totalMinutes} min · {r.interchanges} {r.interchanges === 1 ? 'change' : 'changes'}</span>
                </button>
              ))}
            </div>
          )}
          {sharedWithYou && (
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
              <Users className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <p className="flex-1"><strong>This route was shared with you.</strong> Follow the steps below — board at the platform shown, and change trains where it says <strong>“Change here”</strong>.</p>
              <button type="button" onClick={() => setSharedWithYou(false)} className="-m-1 rounded-full p-1 text-emerald-700 hover:bg-emerald-100" aria-label="Dismiss">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          <JourneyResult result={result} routeIndex={routeIndex} showTimes={liveTimes} />
          {share && (
            // Sticks to the bottom of the screen while the route is on screen, so sharing is always one tap away.
            <div className="sticky z-30" style={{ bottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
              <div className="flex items-center gap-2 rounded-2xl bg-white/95 p-2 shadow-xl shadow-slate-900/10 ring-1 ring-slate-200 backdrop-blur">
                <a href={whatsappUrl(share.message)} target="_blank" rel="noopener noreferrer" onClick={() => onShared('whatsapp')}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-3 font-semibold text-white hover:bg-[#1ebe5b]">
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span><span className="sm:hidden">Share on WhatsApp</span><span className="hidden sm:inline">Share this route on WhatsApp</span></span>
                </a>
                <button type="button" onClick={() => setShareOpen(true)} className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50" aria-label="More ways to share">
                  <Share2 className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[10px] font-medium leading-none mt-0.5">More</span>
                </button>
              </div>
            </div>
          )}
        </section>
      )}
      {share && <ShareSheet open={shareOpen} onClose={closeShare} title={share.title} message={share.message} link={share.link} onShared={onShared} />}
    </div>
  );
}
