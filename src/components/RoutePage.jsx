"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Train,
  Sparkles,
  Route as RouteIcon,
} from "lucide-react";

export default function RoutePage({
  title,
  description,
  highlights = [],
  ctaHref = "/route-planner",
  ctaLabel = "Plan a route",
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 px-4 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              <Train className="mr-2 h-4 w-4" /> Delhi Metro Guide
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={ctaHref}
                className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                {ctaLabel} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/"
                className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back home
              </Link>
            </div>
          </div>

          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-500/20 p-3">
                <Compass className="h-6 w-6 text-cyan-300" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
                  Metro experience
                </p>
                <h2 className="text-xl font-semibold">
                  Everything in one place
                </h2>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-2xl bg-white/10 p-3"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 text-cyan-300" />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 rounded-2xl bg-cyan-500/10 p-3 text-sm text-cyan-200">
              <RouteIcon className="h-4 w-4" /> Designed for quick and simple
              Delhi Metro navigation.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
