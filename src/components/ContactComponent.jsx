// components/ContactComponent.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle, ExternalLink, Info, Loader, Mail, Phone, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';

emailjs.init('8X1PrbFTvGrPeV80R');

const TOPICS = [
  'Wrong route, platform or fare',
  'Missing or renamed station',
  'Suggestion for the website',
  'Advertising or partnership',
  'Something else',
];

// Official DMRC channels, for things only the metro operator can handle.
const DMRC_CHANNELS = [
  { label: 'DMRC helpline', value: '155370', href: 'tel:155370', icon: Phone },
  { label: 'DMRC website', value: 'delhimetrorail.com', href: 'https://www.delhimetrorail.com', icon: ExternalLink },
];

const FAQ = [
  {
    q: 'Are you Delhi Metro (DMRC)?',
    a: 'No. MyDelhi Metro is an independent travel guide and route finder. We are not affiliated with Delhi Metro Rail Corporation. For complaints, lost property, refunds or smart card problems, contact DMRC directly on 155370.',
  },
  {
    q: 'I found a wrong route, platform or fare. What should I do?',
    a: 'Send it with the form on this page: the two stations, what the site showed and what is correct. We check every report and update the data.',
  },
  {
    q: 'Can I complain about a train, staff or a station here?',
    a: 'We cannot act on metro operations. Please call the DMRC helpline 155370 or use the official DMRC website or app.',
  },
];

export default function ContactComponent() {
  const [form, setForm] = useState({ name: '', email: '', subject: TOPICS[0], message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setStatus({ state: 'loading', message: 'Sending your message…' });
    try {
      const res = await emailjs.send('service_it8sv78', 'template_8ripg6c', {
        to_email: 'contact@mydelhimetro.in',
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'medium' }),
      });
      if (res.status !== 200) throw new Error(String(res.status));
      setForm({ name: '', email: '', subject: TOPICS[0], message: '' });
      setStatus({ state: 'success', message: 'Thanks! Your message has reached the MyDelhi Metro team.' });
    } catch {
      setStatus({ state: 'error', message: 'Could not send your message. Please try again in a minute.' });
    }
  };

  const busy = status.state === 'loading';
  const field = 'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15';

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-5xl px-4 py-8 md:py-12">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">Contact MyDelhi Metro</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Questions or corrections about this website, our routes, platforms or fares? Write to us below.
        </p>

        <div className="mt-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <p>
            <strong>We are not DMRC.</strong> MyDelhi Metro is an independent travel guide. For complaints about trains or
            stations, lost property, refunds or smart card issues, contact Delhi Metro directly:{' '}
            <a href="tel:155370" className="font-semibold underline">155370</a> or the{' '}
            <a href="https://www.delhimetrorail.com" target="_blank" rel="noopener noreferrer" className="font-semibold underline">official DMRC website</a>.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6" aria-labelledby="contact-form-title">
            <h2 id="contact-form-title" className="text-xl font-bold text-slate-900">Send us a message</h2>
            <p className="mt-1 text-sm text-slate-500">We usually reply within 1–2 days.</p>

            {status.message && (
              <div role="status" className={`mt-4 flex items-center gap-2 rounded-xl p-3 text-sm ${status.state === 'success' ? 'bg-emerald-50 text-emerald-800' : status.state === 'error' ? 'bg-red-50 text-red-800' : 'bg-blue-50 text-blue-800'}`}>
                {status.state === 'loading' ? <Loader className="h-4 w-4 animate-spin" /> : status.state === 'success' ? <CheckCircle className="h-4 w-4" /> : status.state === 'error' ? <AlertCircle className="h-4 w-4" /> : null}
                {status.message}
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Your name
                  <input name="name" value={form.name} onChange={onChange} required disabled={busy} className={`mt-1 ${field}`} autoComplete="name" />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  Email
                  <input type="email" name="email" value={form.email} onChange={onChange} required disabled={busy} className={`mt-1 ${field}`} autoComplete="email" />
                </label>
              </div>
              <label className="block text-sm font-medium text-slate-700">
                Topic
                <select name="subject" value={form.subject} onChange={onChange} disabled={busy} className={`mt-1 ${field}`}>
                  {TOPICS.map(t => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Message
                <textarea name="message" value={form.message} onChange={onChange} required disabled={busy} rows={5} className={`mt-1 ${field}`}
                  placeholder="For a wrong route: the two stations, what the site showed and what is correct." />
              </label>
              <button type="submit" disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-60 sm:w-auto">
                {busy ? <Loader className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />} Send message
              </button>
            </form>
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="flex items-center gap-2 font-bold text-slate-900"><Mail className="h-5 w-5 text-blue-600" aria-hidden="true" /> About this website</h2>
              <p className="mt-2 text-sm text-slate-600">
                Route, platform, fare or station corrections, suggestions and advertising enquiries: use the form, or email{' '}
                <a href="mailto:contact@mydelhimetro.in" className="font-semibold text-blue-700 hover:underline">contact@mydelhimetro.in</a>.
                Read more <Link href="/about" className="font-medium text-blue-700 hover:underline">about us</Link>.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h2 className="font-bold text-slate-900">Official Delhi Metro (DMRC) contacts</h2>
              <p className="mt-1 text-sm text-slate-500">For anything about trains, stations, tickets or lost items.</p>
              <ul className="mt-3 space-y-2">
                {DMRC_CHANNELS.map(({ label, value, href, icon: Icon }) => (
                  <li key={label}>
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 hover:bg-slate-50">
                      <Icon className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                      <span><span className="block text-xs text-slate-500">{label}</span><span className="font-semibold text-slate-900">{value}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-10" aria-labelledby="contact-faq">
          <h2 id="contact-faq" className="text-xl font-bold text-slate-900">Common questions</h2>
          <div className="mt-3 space-y-2">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group rounded-xl border border-slate-200 bg-white p-4">
                <summary className="cursor-pointer font-semibold text-slate-900">{q}</summary>
                <p className="mt-2 text-sm text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
