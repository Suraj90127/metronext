import React from 'react';
import { ArrowRightLeft, Clock, Footprints, IndianRupee, Info, MapPin, Route as RouteIcon, TrainFront, TriangleAlert } from 'lucide-react';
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

function Platform({ value, verb }) {
  if (!value) return <span className="text-slate-600">{verb} — check the platform sign for your direction</span>;
  return (
    <span>
      {verb} <strong className="rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-white">Platform {value.replace('/', ' or ')}</strong>
    </span>
  );
}

function directionText(leg) {
  if (leg.circular && leg.line === 'pink') return `"${leg.direction}" Circular Line, ${leg.direction === '+' ? 'clockwise' : 'anticlockwise'}, next stop ${leg.nextStation}`;
  if (leg.circular) return `loop train, next stop ${leg.nextStation}`;
  return `towards ${leg.towards.join(' / ')}`;
}

function RideLeg({ leg, index, showTimes }) {
  const middle = leg.stations.slice(1, -1);
  return (
    <li className="relative pl-10">
      <span className="absolute left-[11px] top-2 bottom-0 w-1.5 rounded-full" style={{ backgroundColor: leg.color }} aria-hidden="true" />
      <span className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border-4 bg-white text-[11px] font-black" style={{ borderColor: leg.color }}>{index}</span>
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <LinePill leg={leg} />
          <span className="text-sm text-slate-500">
            {leg.stops} {leg.stops === 1 ? 'stop' : 'stops'} · {formatDuration(leg.minutes)} · {leg.km} km
          </span>
        </div>
        <p className="mt-3 text-base font-semibold text-slate-900">
          Board at {leg.from} <span className="font-normal text-slate-500">({directionText(leg)})</span>
        </p>
        <p className="mt-1 text-sm"><Platform value={leg.boardPlatform} verb="Wait on" /></p>
        {showTimes && (
          <p className="mt-1 text-sm text-slate-600">
            Trains about every {leg.headway} min now · board ~{leg.departAt}
          </p>
        )}
        {middle.length > 0 && (
          <details className="group mt-3 rounded-xl bg-slate-50 px-3 py-2">
            <summary className="cursor-pointer select-none text-sm font-medium text-slate-700">
              {middle.length} intermediate {middle.length === 1 ? 'station' : 'stations'}
            </summary>
            <ol className="mt-2 space-y-1.5 border-l-2 pl-3" style={{ borderColor: leg.color }}>
              {middle.map(s => (
                <li key={s.id} className="text-sm text-slate-700">
                  {s.name}
                  {s.interchange && <span className="ml-2 rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-slate-600">Interchange</span>}
                </li>
              ))}
            </ol>
          </details>
        )}
        <p className="mt-3 text-base font-semibold text-slate-900">
          Get off at {leg.to}
          {showTimes && <span className="font-normal text-slate-500"> · ~{leg.arriveAt}</span>}
        </p>
        {leg.alightPlatform && <p className="text-sm text-slate-600">Train arrives at Platform {leg.alightPlatform.replace('/', ' or ')}</p>}
        {showTimes && !leg.running && (
          <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-amber-700"><TriangleAlert className="h-4 w-4" />This line is likely not running at this hour.</p>
        )}
      </div>
    </li>
  );
}

function ChangeLeg({ leg, nextRide }) {
  return (
    <li className="relative pl-10">
      <span className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-white"><ArrowRightLeft className="h-4 w-4" aria-hidden="true" /></span>
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
        <p className="font-semibold text-amber-900">
          {leg.type === 'walk' ? `Walk from ${leg.from} to ${leg.to}` : `Change at ${leg.at}`}
        </p>
        <p className="mt-1 text-sm text-amber-900/80">
          {leg.type === 'walk'
            ? leg.note
            : leg.sameLine
              ? `Stay on the ${leg.toLine} but change trains here: trains from this branch do not run through.`
              : `Follow the ${leg.toLine} signs.`}
          {' '}About {leg.minutes} min walk.
          {nextRide && nextRide.boardPlatform && ` Go to Platform ${nextRide.boardPlatform.replace('/', ' or ')} (${directionText(nextRide)}).`}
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
  let rideNo = 0;
  return (
    <div className="space-y-4">
      <RouteSummary route={route} showTimes={showTimes} />
      {route.notices.map(n => (
        <p key={n} className="flex gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"><Info className="mt-0.5 h-4 w-4 shrink-0" />{n}</p>
      ))}
      {showTimes && !route.allRunning && (
        <p className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800"><TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />Metro service is usually closed at this time (roughly 11:30 PM to 5:30 AM). Plan for the first train.</p>
      )}
      <ol className="space-y-3">
        <li className="relative pl-10">
          <span className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white"><RouteIcon className="h-4 w-4" aria-hidden="true" /></span>
          <p className="pt-0.5 font-semibold text-slate-900">Start at {result.from.name} <span className="font-normal text-slate-500">{result.from.hindi}</span></p>
        </li>
        {legs.map((leg, i) => {
          if (leg.type === 'ride') { rideNo++; return <RideLeg key={i} leg={leg} index={rideNo} showTimes={showTimes} />; }
          const nextRide = legs.slice(i + 1).find(l => l.type === 'ride');
          return <ChangeLeg key={i} leg={leg} nextRide={nextRide} />;
        })}
        <li className="relative pl-10">
          <span className="absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white"><Footprints className="h-4 w-4" aria-hidden="true" /></span>
          <p className="pt-0.5 font-semibold text-slate-900">Arrive at {result.to.name} <span className="font-normal text-slate-500">{result.to.hindi}</span></p>
        </li>
      </ol>
      <FareDetails fare={route.fare} />
      <p className="text-xs text-slate-500">
        Platform numbers come from published station layouts; always confirm with the signboards. Times are estimates from distance and typical train frequency, not a live timetable.
      </p>
    </div>
  );
}
