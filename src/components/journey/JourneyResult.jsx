import React from 'react';
import { ArrowRight, ArrowRightLeft, ChevronDown, Footprints, Clock, Flag, IndianRupee, Info, MapPin, TrainFront, TriangleAlert } from 'lucide-react';
import { formatDuration } from '../../lib/metro/time';
import { rupees } from '../../lib/metro/fare';

function LinePill({ leg }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold" style={{ backgroundColor: leg.color, color: leg.textColor }}>
      <TrainFront className="h-3.5 w-3.5" aria-hidden="true" />
      {leg.lineName}
    </span>
  );
}

function platformText(value) {
  return value.replace('/', ' or ');
}

function directionText(leg) {
  if (leg.circular && leg.line === 'pink') return `"${leg.direction}" Circular Line, ${leg.direction === '+' ? 'clockwise' : 'anticlockwise'}, next stop ${leg.nextStation}`;
  if (leg.circular) return `loop train, next stop ${leg.nextStation}`;
  return `towards ${leg.towards.join(' / ')}`;
}

/** Vertical line segment + dot for one row of the station timeline (centre at 11px). */
function Track({ color, kind }) {
  const seg = kind === 'start' ? 'top-3 bottom-0' : kind === 'end' ? 'top-0 h-3' : 'inset-y-0';
  return (
    <>
      <span className={`absolute left-[9px] w-1 ${seg}`} style={{ backgroundColor: color }} aria-hidden="true" />
      {kind === 'mid'
        ? <span className="absolute left-[6px] top-[9px] h-2.5 w-2.5 rounded-full ring-2 ring-white" style={{ backgroundColor: color }} aria-hidden="true" />
        : <span className="absolute left-[3px] top-1 h-4 w-4 rounded-full border-[3px] bg-white" style={{ borderColor: color }} aria-hidden="true" />}
    </>
  );
}

function RideLeg({ leg, showTimes, isLast }) {
  const middle = leg.stations.slice(1, -1);
  return (
    <li className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="h-1.5" style={{ backgroundColor: leg.color }} aria-hidden="true" />
      <div className="p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <LinePill leg={leg} />
          <span className="text-xs text-slate-500">
            {leg.stops} {leg.stops === 1 ? 'stop' : 'stops'} · {formatDuration(leg.minutes)} · {leg.km} km
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm">
          {leg.boardPlatform
            ? <span className="rounded-lg border-2 bg-white px-2 py-0.5 font-bold text-slate-900" style={{ borderColor: leg.color }}>Platform {platformText(leg.boardPlatform)}</span>
            : <span className="rounded-lg bg-slate-100 px-2 py-0.5 font-medium text-slate-600">Check platform sign</span>}
          <span className="text-slate-600">{directionText(leg)}</span>
        </div>

        <ol className="mt-3">
          <li className="relative pb-2 pl-7">
            <Track color={leg.color} kind="start" />
            <p className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold leading-6 text-slate-900">
              <span>Board at {leg.from}</span>
              {showTimes && <span className="text-sm font-medium text-slate-500">{leg.departAt}</span>}
            </p>
            {showTimes && <p className="text-xs text-slate-500">Trains about every {leg.headway} min</p>}
          </li>

          {middle.length > 0 && (
            <li className="relative">
              <span className="absolute inset-y-0 left-[9px] w-1" style={{ backgroundColor: leg.color }} aria-hidden="true" />
              <details className="group" open={middle.length <= 8}>
                <summary className="relative cursor-pointer list-none py-1.5 pl-7 [&::-webkit-details-marker]:hidden">
                  <span className="absolute left-[5px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white" style={{ borderColor: leg.color }} aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-100 active:scale-95">
                    <span className="group-open:hidden">Show {middle.length} {middle.length === 1 ? 'station' : 'stations'} in between</span>
                    <span className="hidden group-open:inline">Hide {middle.length} {middle.length === 1 ? 'station' : 'stations'}</span>
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </span>
                </summary>
                <ol>
                  {middle.map(s => (
                    <li key={s.id} className="relative py-1 pl-7 text-sm leading-5 text-slate-700">
                      <Track color={leg.color} kind="mid" />
                      {s.name}
                      {s.interchange && <span className="ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-500">Interchange</span>}
                    </li>
                  ))}
                </ol>
              </details>
            </li>
          )}

          <li className="relative pl-7 pt-2">
            <Track color={leg.color} kind="end" />
            <p className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold leading-6 text-slate-900">
              <span>Get off at {leg.to}</span>
              {showTimes && <span className="text-sm font-medium text-slate-500">~{leg.arriveAt}</span>}
            </p>
            <p className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
              {!isLast && <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wide text-amber-700"><ArrowRightLeft className="h-3 w-3" aria-hidden="true" />Change here</span>}
              {leg.alightPlatform && <span>Arrives at Platform {platformText(leg.alightPlatform)}</span>}
            </p>
          </li>
        </ol>

        {showTimes && !leg.running && (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-amber-700"><TriangleAlert className="h-4 w-4" />This line is likely not running at this hour.</p>
        )}
      </div>
    </li>
  );
}

function LineChip({ leg, platform }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold" style={{ backgroundColor: leg.color, color: leg.textColor }}>
      {leg.lineName.replace(/ Line$/, '')}
      {platform && <span className="rounded-full bg-white/90 px-1.5 text-[11px] text-slate-900">P{platformText(platform)}</span>}
    </span>
  );
}

/** Transfer between two rides: a two-colour connector, not another stop. */
function ChangeLeg({ leg, prevRide, nextRide }) {
  const prev = prevRide?.color || '#94a3b8';
  const next = nextRide?.color || '#94a3b8';
  const walk = leg.type === 'walk';
  return (
    <li className="flex gap-3 pl-1" aria-label={walk ? `Walk to ${leg.to}` : `Interchange at ${leg.at}`}>
      <div className="flex w-9 shrink-0 flex-col items-center" aria-hidden="true">
        <span className="w-1 flex-1 rounded-full" style={{ backgroundColor: prev }} />
        <span className="my-1 flex h-9 w-9 items-center justify-center rounded-full p-[3px] shadow-md" style={{ background: `linear-gradient(135deg, ${prev} 50%, ${next} 50%)` }}>
          <span className="flex h-full w-full items-center justify-center rounded-full bg-white">
            {walk ? <Footprints className="h-4 w-4 text-slate-700" /> : <ArrowRightLeft className="h-4 w-4 text-slate-700" />}
          </span>
        </span>
        <span className="w-1 flex-1 rounded-full" style={{ backgroundColor: next }} />
      </div>
      <div className="my-1 flex-1 rounded-xl bg-amber-50 px-3 py-2.5 ring-1 ring-amber-200">
        <p className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
          {walk ? 'Walk' : 'Interchange'} · ~{leg.minutes} min
        </p>
        <p className="font-semibold text-slate-900">{walk ? `Walk from ${leg.from} to ${leg.to}` : `Change trains at ${leg.at}`}</p>
        {prevRide && nextRide && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <LineChip leg={prevRide} platform={prevRide.alightPlatform} />
            <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <LineChip leg={nextRide} platform={nextRide.boardPlatform} />
          </div>
        )}
        <p className="mt-1.5 text-sm text-slate-600">
          {walk
            ? leg.note
            : leg.sameLine
              ? `Stay on the ${leg.toLine} but change trains here: trains from this branch do not run through.`
              : `Follow the ${leg.toLine} signs`}
          {!walk && !leg.sameLine && (nextRide?.boardPlatform ? <> to <strong className="text-slate-900">Platform {platformText(nextRide.boardPlatform)}</strong>.</> : '.')}
        </p>
      </div>
    </li>
  );
}

export function RouteSummary({ route, showTimes }) {
  const items = [
    { icon: Clock, label: 'Travel time', value: formatDuration(route.totalMinutes), sub: showTimes ? `${route.startAt} → ~${route.arriveAt}` : 'incl. waiting & walking' },
    { icon: MapPin, label: 'Stations', value: `${route.stationsCount}`, sub: `${route.stops} stops · ${route.km} km` },
    { icon: ArrowRightLeft, label: 'Interchanges', value: `${route.interchanges}`, sub: route.interchanges ? 'see steps below' : 'direct train' },
    {
      icon: IndianRupee,
      label: route.fare.sundayOrHoliday ? 'Fare (Sunday)' : 'Fare',
      value: route.fare.token ? `₹${route.fare.token}` : 'Separate ticket',
      sub: route.fare.token ? `Smart card ₹${rupees(route.fare.smartCard)}${route.fare.complete ? (route.fare.tickets > 1 ? ` · ${route.fare.tickets} tickets` : '') : ' + other tickets'}` : 'see fare details',
    },
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map(({ icon: Icon, label, value, sub }) => (
        <div key={label} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500"><Icon className="h-3.5 w-3.5" aria-hidden="true" />{label}</dt>
          <dd className="mt-1 text-xl font-bold text-slate-900">{value}</dd>
          <dd className="text-xs text-slate-500">{sub}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FareDetails({ fare }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
      <h3 className="mb-2 flex items-center gap-1.5 font-semibold text-slate-900"><IndianRupee className="h-4 w-4" />Fare details</h3>
      <ul className="space-y-1">
        {fare.parts.map((p, i) => (
          <li key={i} className="flex justify-between gap-3">
            <span>{p.label} ({p.stations != null ? `${p.stations} ${p.stations === 1 ? 'station' : 'stations'}` : `${p.km} km`})</span>
            <span className="font-medium">{p.token != null ? `₹${p.token} token · ₹${rupees(p.smartCard)} smart card` : 'separate ticket — check at the station'}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-slate-500">
        DMRC fares since 25 Aug 2025: ₹11–₹64 by distance; Sundays and 26 Jan, 15 Aug, 2 Oct are one slab cheaper. Smart card/NCMC: 10% off, 20% off before 8 AM, 12–5 PM and after 9 PM.
        {fare.parts.some(p => p.system === 'NMRC') ? ' Noida Metro (Aqua Line, NMRC): separate ticket, ₹10–₹50 by number of stations, lower on Sundays and national holidays, 10% off with a smart card.' : ''}
        {fare.offPeak ? ' Off-peak discount applied.' : ''} Fare is estimated from route distance.
      </p>
    </div>
  );
}

export default function JourneyResult({ result, routeIndex = 0, showTimes = true }) {
  const route = result.routes[routeIndex];
  if (!route) return null;
  const legs = route.legs;
  return (
    <div className="space-y-4">
      <RouteSummary route={route} showTimes={showTimes} />
      {route.notices.map(n => (
        <p key={n} className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"><Info className="mt-0.5 h-4 w-4 shrink-0" />{n}</p>
      ))}
      {showTimes && !route.allRunning && (
        <p className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />Metro service is usually closed at this time (roughly 11:30 PM to 5:30 AM). Plan for the first train.</p>
      )}
      <ol className="space-y-1">
        <li className="flex items-center gap-2 px-1 text-sm text-slate-600">
          <MapPin className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>From <strong className="text-slate-900">{result.from.name}</strong> <span className="text-slate-500">{result.from.hindi}</span></span>
        </li>
        {legs.map((leg, i) => {
          if (leg.type === 'ride') return <RideLeg key={i} leg={leg} showTimes={showTimes} isLast={!legs.slice(i + 1).some(l => l.type === 'ride')} />;
          const nextRide = legs.slice(i + 1).find(l => l.type === 'ride');
          const prevRide = legs.slice(0, i).reverse().find(l => l.type === 'ride');
          return <ChangeLeg key={i} leg={leg} prevRide={prevRide} nextRide={nextRide} />;
        })}
        <li className="flex items-center gap-2 px-1 text-sm text-slate-600">
          <Flag className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
          <span>Arrive at <strong className="text-slate-900">{result.to.name}</strong> <span className="text-slate-500">{result.to.hindi}</span>{showTimes && <> · ~{route.arriveAt}</>}</span>
        </li>
      </ol>
      <FareDetails fare={route.fare} />
      <p className="text-xs text-slate-500">
        Platform numbers come from published station layouts; always confirm with the signboards. Times are estimates from distance and typical train frequency, not a live timetable.
      </p>
    </div>
  );
}
