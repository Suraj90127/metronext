"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Map, Route, Train, ShieldCheck } from "lucide-react";

export default function AppPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
              <Train className="mr-2 h-4 w-4" /> Delhi Metro Experience
            </div>
            <h1 className="text-4xl font-bold text-slate-900">
              Your metro journey, simplified.
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Explore stations, route planning, fares and travel guidance with
              the same visual style as the original app.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/route-planner"
                className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Plan a Route <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/delhi-metro-fare"
                className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Fare Details
              </Link>
            </div>
          </div>

          <div className="grid gap-4 rounded-3xl bg-slate-900 p-6 text-white sm:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-4">
              <Route className="mb-3 h-6 w-6 text-cyan-300" />
              <h3 className="font-semibold">Route Planner</h3>
              <p className="mt-2 text-sm text-slate-300">
                Find suitable metro paths between stations.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <Map className="mb-3 h-6 w-6 text-cyan-300" />
              <h3 className="font-semibold">Metro Map</h3>
              <p className="mt-2 text-sm text-slate-300">
                Browse the full network with line information.
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 sm:col-span-2">
              <ShieldCheck className="mb-3 h-6 w-6 text-cyan-300" />
              <h3 className="font-semibold">Secure and simple</h3>
              <p className="mt-2 text-sm text-slate-300">
                Login to personalise your metro experience and keep your
                favourites close by.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
