'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Link2, MessageCircle, Share2, X } from 'lucide-react';
import { whatsappUrl } from '../../lib/shareRoute';

/**
 * Share options for a planned route: bottom sheet on phones, dialog on desktop.
 * Shows the exact message the friend will receive, then WhatsApp / other apps / copy.
 */
export default function ShareSheet({ open, onClose, title, message, link, onShared }) {
  const [copied, setCopied] = useState('');
  const [canNative, setCanNative] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => { setCanNative(typeof navigator !== 'undefined' && !!navigator.share); }, []);

  useEffect(() => {
    if (!open) return undefined;
    setCopied('');
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  if (!open) return null;

  const copy = async (what, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } finally { ta.remove(); }
    }
    setCopied(what);
    onShared?.(what === 'message' ? 'copy_text' : 'copy_link');
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, text: message });
      onShared?.('native');
      onClose();
    } catch { /* cancelled */ }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center md:p-4" role="dialog" aria-modal="true" aria-labelledby="share-sheet-title">
      <button type="button" className="anim-fade absolute inset-0 bg-slate-900/50 backdrop-blur-[2px]" aria-label="Close share options" tabIndex={-1} onClick={onClose} />
      <div className="anim-sheet relative flex max-h-[88vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl md:max-w-md md:rounded-3xl">
        <div className="mx-auto mt-2 h-1.5 w-10 rounded-full bg-slate-200 md:hidden" aria-hidden="true" />
        <div className="flex items-start justify-between gap-3 px-5 pb-2 pt-3 md:pt-5">
          <div>
            <h2 id="share-sheet-title" className="text-lg font-bold text-slate-900">Share this route</h2>
            <p className="text-sm text-slate-500">They tap the link and see the same route — no searching.</p>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="-mr-1 rounded-full p-2 text-slate-500 hover:bg-slate-100" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">Message preview</p>
          <div className="rounded-2xl bg-[#e7f6e3] p-3">
            <pre className="whitespace-pre-wrap break-words font-sans text-[13px] leading-relaxed text-slate-800">{renderBold(message)}</pre>
          </div>
        </div>

        <div className="space-y-2 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
          <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={() => { onShared?.('whatsapp'); onClose(); }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-base font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-[#1ebe5b]">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Send on WhatsApp
          </a>
          <div className={`grid gap-2 ${canNative ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {canNative && (
              <button type="button" onClick={nativeShare} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 px-2 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                <Share2 className="h-5 w-5" aria-hidden="true" /> Other apps
              </button>
            )}
            <button type="button" onClick={() => copy('message', message)} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 px-2 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
              {copied === 'message' ? <Check className="h-5 w-5 text-emerald-600" aria-hidden="true" /> : <Copy className="h-5 w-5" aria-hidden="true" />}
              {copied === 'message' ? 'Copied' : 'Copy message'}
            </button>
            <button type="button" onClick={() => copy('link', link)} className="flex flex-col items-center gap-1 rounded-xl border border-slate-200 px-2 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
              {copied === 'link' ? <Check className="h-5 w-5 text-emerald-600" aria-hidden="true" /> : <Link2 className="h-5 w-5" aria-hidden="true" />}
              {copied === 'link' ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Show WhatsApp-style *bold* and _italic_ in the preview. */
function renderBold(text) {
  return text.split(/(\*[^*\n]+\*|(?<![\w/])_[^_\n]+_(?![\w/]))/g).map((part, i) => {
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <strong key={i}>{part.slice(1, -1)}</strong>;
    if (part.length > 2 && part.startsWith('_') && part.endsWith('_')) return <em key={i} className="text-slate-600">{part.slice(1, -1)}</em>;
    return part;
  });
}
