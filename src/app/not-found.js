"use client";

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-16 text-white">
      <div className="max-w-2xl rounded-3xl border border-white/10 bg-white/10 p-10 text-center shadow-2xl backdrop-blur">
        <p className="text-6xl font-black text-cyan-300">404</p>
        <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-slate-300">The page you requested could not be found. Return to the metro guide home to continue planning your journey.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400">
            <Home className="h-4 w-4" /> Go home
          </Link>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" /> Go back
          </button>
        </div>
      </div>
    </div>
  );
}
