'use client';
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { searchStations, LINES } from '../../lib/metro/network';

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

  useEffect(() => { setQuery(value ? value.name : ''); }, [value]);

  const results = useMemo(() => (query && (!value || query !== value.name) ? searchStations(query, 8) : []), [query, value]);

  useEffect(() => {
    const onDoc = e => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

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
          onFocus={() => setOpen(true)}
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
        <ul id={`${listId}-list`} role="listbox" className="absolute z-30 mt-1 max-h-80 w-full overflow-auto rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
          {results.map(({ station, matched }, i) => (
            <li
              key={station.id}
              role="option"
              aria-selected={i === active}
              className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 ${i === active ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
              onMouseEnter={() => setActive(i)}
              onMouseDown={e => { e.preventDefault(); choose(station); }}
            >
              <span className="min-w-0">
                <span className="block truncate font-medium text-slate-900">{station.name}</span>
                <span className="block truncate text-xs text-slate-500">
                  {station.hindi}
                  {matched ? ` · formerly / also "${matched}"` : ''}
                </span>
              </span>
              <LineDots lines={station.lines} />
            </li>
          ))}
        </ul>
      )}
      {open && query.length >= 2 && results.length === 0 && (!value || query !== value.name) && (
        <div className="absolute z-30 mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-500 shadow-xl">
          No station matches “{query}”.
        </div>
      )}
    </div>
  );
}
