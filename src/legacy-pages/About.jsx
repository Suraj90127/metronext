"use client";

import Link from "next/link";
import {
  ArrowRight,
  Heart,
  MapPin,
  Route,
  ShieldCheck,
  Train,
  Users,
  Zap,
} from "lucide-react";

const highlights = [
  {
    title: "Route planner",
    description: "Find the fastest and simplest metro path between stations.",
    icon: <Route className="h-6 w-6" />,
  },
  {
    title: "Station guide",
    description: "Browse stations and nearby places with easy navigation.",
    icon: <MapPin className="h-6 w-6" />,
  },
  {
    title: "Travel assurance",
    description: "Get dependable guidance for daily commuting and sightseeing.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-950 via-slate-900 to-purple-950 p-8 shadow-2xl sm:p-12 lg:p-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100">
                <Heart className="h-4 w-4" /> Delhi Metro companion
              </div>
              <h1 className="text-4xl font-black leading-tight sm:text-5xl">
                Explore Delhi Metro with clarity and confidence.
              </h1>
              <p className="mt-5 text-lg text-slate-300">
                The app brings together station details, route planning, fare
                guidance, and travel tips in one polished experience for daily
                commuters and visitors.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/route-planner"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  Plan a route <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/network"
                  className="rounded-full border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
                >
                  Browse network
                </Link>
              </div>
            </div>

            <div className="grid gap-4 rounded-[1.5rem] border border-white/10 bg-white/10 p-6 backdrop-blur sm:grid-cols-2 lg:min-w-[360px]">
              <div className="rounded-2xl bg-slate-900/70 p-4">
                <Train className="mb-3 h-6 w-6 text-cyan-300" />
                <h2 className="font-semibold">Metro-ready</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Smoother navigation with clear station-to-station guidance.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-900/70 p-4">
                <Users className="mb-3 h-6 w-6 text-cyan-300" />
                <h2 className="font-semibold">For everyone</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Built for regular riders, tourists, and first-time visitors.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-900/70 p-4 sm:col-span-2">
                <Zap className="mb-3 h-6 w-6 text-cyan-300" />
                <h2 className="font-semibold">Fast and dependable</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Quick access to routes, stations, and essential transit
                  information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-slate-900/80 p-6 shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-xl bg-cyan-500/10 p-3 text-cyan-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
