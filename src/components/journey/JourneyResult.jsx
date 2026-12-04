import React from 'react';
import { ArrowRightLeft, ChevronDown, Clock, Flag, IndianRupee, Info, MapPin, TrainFront, TriangleAlert } from 'lucide-react';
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

function RideLeg({ leg, showTimes }) {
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
                <summary className="relative flex cursor-pointer list-none items-center gap-1 py-1.5 pl-7 text-sm font-medium text-slate-500 hover:text-slate-800 [&::-webkit-details-marker]:hidden">
                  <span className="absolute left-[5px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white" style={{ borderColor: leg.color }} aria-hidden="true" />
                  {middle.length} {middle.length === 1 ? 'station' : 'stations'} in between
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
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
            {leg.alightPlatform && <p className="text-xs text-slate-500">Arrives at Platform {platformText(leg.alightPlatform)}</p>}
          </li>
        </ol>

        {showTimes && !leg.running && (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-amber-700"><TriangleAlert className="h-4 w-4" />This line is likely not running at this hour.</p>
        )}
      </div>
    </li>
  );
}

function ChangeLeg({ leg, nextRide }) {
  return (
    <li className="flex gap-2.5 rounded-xl border border-dashed border-amber-300 bg-amber-50 px-3 py-2.5 text-sm text-amber-900">
      <ArrowRightLeft className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
      <div>
        <p className="font-semibold">
          {leg.type === 'walk' ? `Walk from ${leg.from} to ${leg.to}` : `Change at ${leg.at}`}
          <span className="font-normal text-amber-800"> · ~{leg.minutes} min walk</span>
        </p>
        <p className="mt-0.5 text-amber-900/80">
          {leg.type === 'walk'
            ? leg.note
            : leg.sameLine
              ? `Stay on the ${leg.toLine} but change trains here: trains from this branch do not run through.`
              : `Follow the ${leg.toLine} signs.`}
          {nextRide && nextRide.boardPlatform && <> Go to <strong>Platform {platformText(nextRide.boardPlatform)}</strong>.</>}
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
      sub: route.fare.token ? `Smart card ₹${rupees(route.fare.smartCard)}${route.fare.complete ? '' : ' + other tickets'}` : 'see fare details',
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
            <span>{p.label} ({p.km} km)</span>
            <span className="font-medium">{p.token != null ? `₹${p.token} token · ₹${rupees(p.smartCard)} smart card` : 'separate ticket — check at the station'}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-slate-500">
        DMRC fares since 25 Aug 2025: ₹11–₹64 by distance; Sundays and 26 Jan, 15 Aug, 2 Oct are one slab cheaper. Smart card/NCMC: 10% off, 20% off before 8 AM, 12–5 PM and after 9 PM.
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
      <ol className="space-y-2.5">
        <li className="flex items-center gap-2 px-1 text-sm text-slate-600">
          <MapPin className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>From <strong className="text-slate-900">{result.from.name}</strong> <span className="text-slate-500">{result.from.hindi}</span></span>
        </li>
        {legs.map((leg, i) => {
          if (leg.type === 'ride') return <RideLeg key={i} leg={leg} showTimes={showTimes} />;
          const nextRide = legs.slice(i + 1).find(l => l.type === 'ride');
          return <ChangeLeg key={i} leg={leg} nextRide={nextRide} />;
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
