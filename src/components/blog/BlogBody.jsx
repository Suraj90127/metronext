import React from 'react';
import Link from 'next/link';
import { ArrowRightLeft, Clock, IndianRupee, Info, TrainFront } from 'lucide-react';
import { LINES, STATIONS, STATION_LIST, lineStations } from '../../lib/metro/network';
import { describeRoute, planReference, routeSlug } from '../../lib/seo';
import { anchor } from '../../lib/blog/posts';

/** Inline text: [label](/href) links and **bold**. */
export function Inline({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      const internal = m[2].startsWith('/');
      parts.push(internal
        ? <Link key={k++} href={m[2]} className="font-medium text-blue-700 underline decoration-blue-200 underline-offset-2 hover:decoration-blue-600">{m[1]}</Link>
        : <a key={k++} href={m[2]} rel="noopener" className="font-medium text-blue-700 underline">{m[1]}</a>);
    } else parts.push(<strong key={k++} className="font-semibold text-slate-900">{m[3]}</strong>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function LineDot({ lineKey, size = 'h-2.5 w-2.5' }) {
  return <span className={`inline-block ${size} shrink-0 rounded-full ring-1 ring-black/10`} style={{ backgroundColor: LINES[lineKey].color }} title={LINES[lineKey].name} />;
}

function StationList({ lineKey }) {
  const line = LINES[lineKey];
  const stations = lineStations(lineKey);
  return (
    <ol className="my-5 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
      {stations.map((s, i) => {
        const others = s.lines.filter(l => l !== lineKey);
        const end = i === 0 || i === stations.length - 1;
        return (
          <li key={s.id} className="relative flex items-start gap-3 py-1.5 pl-1">
            {i < stations.length - 1 && <span className="absolute left-[9px] top-4 h-full w-1" style={{ backgroundColor: line.color }} aria-hidden="true" />}
            <span className={`relative z-10 mt-1 shrink-0 rounded-full ${end || others.length ? 'h-4 w-4 border-[3px] bg-white' : 'ml-[3px] mr-[3px] mt-[7px] h-2.5 w-2.5'}`} style={end || others.length ? { borderColor: line.color } : { backgroundColor: line.color }} aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <Link href={`/station/${s.id}`} className={`text-[15px] hover:text-blue-700 hover:underline ${end || others.length ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>{s.name}</Link>
              <span className="ml-2 text-xs text-slate-400">{s.hindi}</span>
              {others.length > 0 && (
                <span className="ml-2 inline-flex items-center gap-1 align-middle">
                  {others.map(l => <LineDot key={l} lineKey={l} />)}
                  <span className="text-xs text-slate-500">{others.map(l => LINES[l].name.replace(/ \(.*\)$/, '')).join(', ')}</span>
                </span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function InterchangeTable() {
  const list = STATION_LIST.filter(s => s.lines.length > 1).sort((a, b) => b.lines.length - a.lines.length || a.name.localeCompare(b.name));
  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
          <tr><th className="px-3 py-2.5">Station</th><th className="px-3 py-2.5">Lines</th></tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {list.map(s => (
            <tr key={s.id}>
              <td className="px-3 py-2.5"><Link href={`/station/${s.id}`} className="font-medium text-blue-700 hover:underline">{s.name}</Link></td>
              <td className="px-3 py-2.5">
                <span className="flex flex-wrap gap-1.5">
                  {s.lines.map(l => (
                    <span key={l} className="rounded-full px-2 py-0.5 text-xs font-semibold" style={{ backgroundColor: LINES[l].color, color: LINES[l].text }}>{LINES[l].name.replace(/ \(.*\)$/, '')}</span>
                  ))}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RouteCard({ from, to, detailed }) {
  const result = planReference(from, to);
  if (!result.ok) return null;
  const r = result.routes[0];
  const rides = r.legs.filter(l => l.type === 'ride');
  return (
    <Link href={`/route/${routeSlug(from, to)}`} className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow">
      <span className="block font-semibold text-slate-900">{STATIONS[from].name} → {STATIONS[to].name}</span>
      <span className="mt-2 flex flex-wrap items-center gap-1.5">
        {rides.map((l, i) => (
          <React.Fragment key={i}>
            {i > 0 && <ArrowRightLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
            <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold" style={{ backgroundColor: l.color, color: l.textColor }}>
              <TrainFront className="h-3 w-3" aria-hidden="true" />{l.lineName.replace(/ \(.*\)$/, '')}{l.boardPlatform ? ` · P${l.boardPlatform}` : ''}
            </span>
          </React.Fragment>
        ))}
      </span>
      <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
        <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" aria-hidden="true" />{r.totalMinutes} min</span>
        <span>{r.interchanges} {r.interchanges === 1 ? 'change' : 'changes'} · {r.stops} stops</span>
        {r.fare.token ? <span className="inline-flex items-center gap-0.5"><IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />{r.fare.token}{r.fare.complete ? (r.fare.tickets > 1 ? ` (${r.fare.tickets} tickets)` : '') : ' + separate ticket'}</span> : <span>Separate ticket</span>}
      </span>
      {detailed && <span className="mt-2 block text-sm leading-relaxed text-slate-700">{describeRoute(result)}</span>}
      <span className="mt-2 block text-sm font-semibold text-blue-700">Platforms and every stop →</span>
    </Link>
  );
}

export default function BlogBody({ blocks }) {
  return (
    <div className="text-[16px] leading-relaxed text-slate-700 sm:text-[17px]">
      {blocks.map((b, i) => {
        if (b.h2) return <h2 key={i} id={anchor(b.h2)} className="mb-3 mt-10 scroll-mt-24 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{b.h2}</h2>;
        if (b.h3) return <h3 key={i} className="mb-2 mt-6 text-lg font-semibold text-slate-900">{b.h3}</h3>;
        if (b.p) return <p key={i} className="my-4"><Inline text={b.p} /></p>;
        if (b.ul) return <ul key={i} className="my-4 list-disc space-y-2 pl-5 marker:text-blue-500">{b.ul.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
        if (b.ol) return <ol key={i} className="my-4 list-decimal space-y-2 pl-5 marker:font-semibold marker:text-blue-600">{b.ol.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
        if (b.note) return <p key={i} className="my-5 flex gap-2.5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-[15px] text-blue-950"><Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" /><span><Inline text={b.note} /></span></p>;
        if (b.table) return (
          <div key={i} className="my-5 overflow-x-auto rounded-2xl border border-slate-200">
            <table className={`w-full text-left text-sm ${b.table.head.length > 2 ? 'min-w-[28rem]' : ''}`}>
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>{b.table.head.map(h => <th key={h} className="px-3 py-2.5">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {b.table.rows.map((row, j) => <tr key={j}>{row.map((c, k) => <td key={k} className="px-3 py-2.5 align-top"><Inline text={String(c)} /></td>)}</tr>)}
              </tbody>
            </table>
          </div>
        );
        if (b.stations) return <StationList key={i} lineKey={b.stations} />;
        if (b.interchanges) return <InterchangeTable key={i} />;
        if (b.route) return <div key={i} className="my-5"><RouteCard from={b.route[0]} to={b.route[1]} detailed /></div>;
        if (b.routes) return <div key={i} className="my-5 grid gap-3 sm:grid-cols-2">{b.routes.map(([a, c]) => <RouteCard key={`${a}-${c}`} from={a} to={c} />)}</div>;
        return null;
      })}
    </div>
  );
}
