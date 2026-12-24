'use client';
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { searchStations, LINES } from '../../lib/metro/network';
import { searchPlaces } from '../../lib/places';

function LineDots({ lines }) {
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      {lines.map(l => (
        <span key={l} className="inline-block h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ backgroundColor: LINES[l].color }} />
      ))}
    </span>
  );
}

/**
 * Accessible station combobox. Matches English names, old names (e.g. "Pitampura", "HUDA City Centre") and Hindi.
 */
export default function StationPicker({ label, value, onChange, placeholder, icon, autoFocus = false, overlayAction = false }) {
  const [query, setQuery] = useState(value ? value.name : '');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef(null);
  const inputRef = useRef(null);
  const listId = useId();
  const [maxH, setMaxH] = useState(320);

  useEffect(() => { setQuery(value ? value.name : ''); }, [value]);

  // Stations first, then up to three places ("India Gate" -> its nearest station).
  const results = useMemo(() => {
    if (!query || (value && query === value.name)) return [];
    const stations = searchStations(query, 8);
    const places = searchPlaces(query, 3).map(place => ({ place, station: place.stations[0].station }));
    return [...stations.slice(0, places.length ? 6 : 8), ...places];
  }, [query, value]);

  useEffect(() => {
    const onDoc = e => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  // Phones: the keyboard covers the lower half of the screen, so bring the field to the top
  // (below the sticky header) and fit the suggestion list into the space that is left.
  const bringIntoView = () => {
    if (typeof window === 'undefined' || window.innerWidth >= 768) return;
    setTimeout(() => {
      const box = boxRef.current;
      if (!box) return;
      const header = document.querySelector('header');
      const offset = (header ? Math.max(0, header.getBoundingClientRect().bottom) : 0) + 8;
      const top = box.getBoundingClientRect().top + window.scrollY - offset;
      if (Math.abs(box.getBoundingClientRect().top - offset) > 4) window.scrollTo({ top, behavior: 'smooth' });
    }, 300);
  };

  useEffect(() => {
    if (!open) return undefined;
    const vv = window.visualViewport;
    const calc = () => {
      const r = boxRef.current?.getBoundingClientRect();
      if (!r) return;
      const bottom = vv ? vv.height + vv.offsetTop : window.innerHeight;
      setMaxH(Math.round(Math.max(150, Math.min(320, bottom - r.bottom - 12))));
    };
    calc();
    vv?.addEventListener('resize', calc);
    vv?.addEventListener('scroll', calc);
    window.addEventListener('scroll', calc, { passive: true });
    return () => {
      vv?.removeEventListener('resize', calc);
      vv?.removeEventListener('scroll', calc);
      window.removeEventListener('scroll', calc);
    };
  }, [open]);

  const choose = st => {
    onChange(st);
    setQuery(st.name);
    setOpen(false);
  };

  const onKeyDown = e => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter') && results.length) { setOpen(true); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter' && results[active]) { e.preventDefault(); choose(results[active].station); }
    else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div ref={boxRef} className="relative">
      <label htmlFor={`${listId}-input`} className={`text-xs font-semibold uppercase tracking-wide text-slate-500 ${overlayAction ? 'sr-only md:not-sr-only md:mb-1 md:block' : 'mb-1 block'}`}>
        {label}
      </label>
      <div className={`flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-3 shadow-sm ${overlayAction ? 'pr-14 md:pr-3' : ''} focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20`}>
        {icon}
        <input
          id={`${listId}-input`}
          ref={inputRef}
          autoFocus={autoFocus}
          role="combobox"
          aria-expanded={open && results.length > 0}
          aria-controls={`${listId}-list`}
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-base font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
          placeholder={placeholder}
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); setActive(0); if (value) onChange(null); }}
          onFocus={() => { setOpen(true); bringIntoView(); }}
          onKeyDown={onKeyDown}
        />
        {query && (
          <button
            type="button"
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label={`Clear ${label}`}
            onClick={() => { setQuery(''); onChange(null); inputRef.current?.focus(); }}
          >
            ×
          </button>
        )}
      </div>
      {open && results.length > 0 && (
        <ul id={`${listId}-list`} role="listbox" style={{ maxHeight: maxH }} className="absolute z-30 mt-1 w-full overflow-auto overscroll-contain rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
          {results.map(({ station, matched, place }, i) => (
            <li
              key={place ? `place-${place.slug}` : station.id}
              role="option"
              aria-selected={i === active}
              className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 ${i === active ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={e => { e.preventDefault(); choose(station); }}
            >
              <span className="min-w-0">
                {place ? (
                  <>
                    <span className="block truncate font-medium text-slate-900">📍 {place.name}</span>
                    <span className="block truncate text-xs text-emerald-700">Nearest metro: {station.name}</span>
                  </>
                ) : (
                  <>
                    <span className="block truncate font-medium text-slate-900">{station.name}</span>
                    <span className="block truncate text-xs text-slate-500">
                      {station.hindi}
                      {matched ? ` · formerly / also "${matched}"` : ''}
                    </span>
                  </>
                )}
              </span>
              <LineDots lines={station.lines} />
            </li>
          ))}
        </ul>
      )}
      {open && query.length >= 2 && results.length === 0 && (!value || query !== value.name) && (
        <div className="absolute z-30 mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-500 shadow-xl">
          No station or place matches “{query}”.
        </div>
      )}
    </div>
  );
}
