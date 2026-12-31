'use client';

import React, { useState, useEffect, useRef, lazy, Suspense } from 'react'
import Link from 'next/link'
import {
  Map, CreditCard, 
  Train, Navigation, Smartphone, 
  MapPin, Globe,
  ChevronRight, Route, Ticket,
  ArrowRight
} from 'lucide-react'
import { metroLinesData, metroStations } from '../utils/metroDataConfig'
import JourneyPlanner from '../components/journey/JourneyPlanner'

const InteractiveMetroMap = lazy(() => import('../components/InteractiveMetroMap'));
const SEORichContent = lazy(() => import('../components/SEORichContent'));

const HomeClient = () => {
  const [showSEO, setShowSEO] = useState(false);
  const [loadMap, setLoadMap] = useState(false);
  const [counters, setCounters] = useState([303, 12, 416, 4.9]);
  const [showFab, setShowFab] = useState(false);
  // Network size as of Dec 2026 (DMRC incl. Aqua Line and Rapid Metro): 303 stations, 12 lines, 416.5 km, ~4,921 train trips a day.
  const targetValues = [303, 12, 416, 4.9];
  const duration = 2000;
  const statsRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 800) {
        setLoadMap(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      // Hide while a route result is on screen: its own share bar sits at the bottom there.
      const r = document.getElementById('journey-result')?.getBoundingClientRect();
      const resultOnScreen = r && r.top < window.innerHeight && r.bottom > 0;
      setShowFab(window.scrollY > 600 && !resultOnScreen);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowSEO(true), 6000);
    return () => clearTimeout(t);
  }, []);

  const startCounters = () => {
    const startTime = Date.now();
    const updateCounters = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
      const easedProgress = easeOutCubic(progress);
      
      const newCounters = targetValues.map((target, index) => {
        if (index === 3) {
          return parseFloat((target * easedProgress).toFixed(1));
        }
        return Math.floor(target * easedProgress);
      });
      setCounters(newCounters);
      
      if (progress < 1) {
        requestAnimationFrame(updateCounters);
      } else {
        setCounters(targetValues);
      }
    };
    requestAnimationFrame(updateCounters);
  };

  const stats = [
    { number: counters[0], label: 'Stations', color: 'text-blue-600', suffix: '' },
    { number: counters[1], label: 'Lines', color: 'text-emerald-600', suffix: '' },
    { number: counters[2], label: 'km network', color: 'text-violet-600', suffix: '+' },
    { number: counters[3], label: 'Trips / day', color: 'text-amber-600', suffix: 'K' }
  ];

  const popularStations = [
    {
      name: "Rajiv Chowk Metro Station",
      lines: ["Blue Line", "Yellow Line"],
      desc: "Heart of Connaught Place and one of the busiest interchange hubs in Delhi Metro network.",
      daily: "4 Lakh+ commuters",
      link: "/rajiv-chowk-metro-station"
    },
    {
      name: "New Delhi Metro Station",
      lines: ["Yellow Line", "Airport Express"],
      desc: "Direct connectivity to New Delhi Railway Station and Airport Express Line.",
      daily: "3.5 Lakh+ commuters",
      link: "/new-delhi-metro-station"
    },
    {
      name: "Kashmere Gate Metro Station",
      lines: ["Red Line", "Yellow Line", "Violet Line"],
      desc: "Largest interchange station connecting ISBT, Old Delhi & central corridors.",
      daily: "3 Lakh+ commuters",
      link: "/kashmere-gate-metro-station"
    },
    {
      name: "Noida City Centre Metro Station",
      lines: ["Blue Line"],
      desc: "Key metro station serving Noida’s commercial and residential zones.",
      daily: "2.5 Lakh+ commuters",
      link: "/noida-city-centre-metro-station"
    },
  ];

  const features = [
    {
      icon: <Route className="h-6 w-6" />,
      title: 'Route Planner',
      description: 'Line, direction, platform, interchanges, stops and fare',
      link: '/route-planner',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      icon: <Map className="h-6 w-6" />,
      title: 'Live Network',
      description: 'Interactive Delhi Metro network map',
      link: '/network',
      color: 'from-emerald-600 to-green-500',
    },
    {
      icon: <Ticket className="h-6 w-6" />,
      title: 'Smart Card',
      description: 'Virtual card & travel history',
      link: '/smart-card',
      color: 'from-violet-600 to-purple-500',
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: 'Explore Delhi',
      description: 'Metro routes to attractions',
      link: '/places',
      color: 'from-amber-600 to-orange-500',
    }
  ];

  const touristAttractions = [
    {
      name: 'Lotus Temple',
      station: 'Kalkaji Mandir',
      line: 'Magenta Line',
      time: '12 min',
      image: '/assets/opt/Lotus.webp'
    },
    {
      name: 'Qutub Minar',
      station: 'Qutub Minar',
      line: 'Yellow Line',
      time: '25 min',
      image: '/assets/opt/Qutb-Minar.webp'
    },
    {
      name: 'India Gate',
      station: 'Central Secretariat',
      line: 'Yellow Line',
      time: '5 min',
      image: '/assets/opt/indiaget.webp'
    },
    {
      name: 'Red Fort',
      station: 'Chandni Chowk',
      line: 'Yellow Line',
      time: '15 min',
      image: '/assets/opt/redfort.webp'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero: route finder first */}
      <section id="find-route" className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-cyan-100/60 blur-3xl" aria-hidden="true" />
        <div className="container relative mx-auto px-4 pb-6 pt-3 md:pb-14 md:pt-12 lg:pt-16">
          <div className="grid items-center gap-3 sm:gap-5 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
            <div className="text-center lg:text-left">
              <p className="mb-3 hidden items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Updated for the December 2026 network
              </p>
              <h1 className="text-[22px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Delhi Metro <span className="text-blue-600">Route Finder</span>
              </h1>
              <p className="mx-auto mt-1 max-w-md text-sm leading-snug text-slate-600 sm:mt-2 sm:text-lg sm:leading-relaxed lg:mx-0">
                Line, platform, interchanges and fare for any two stations.
              </p>
              <ul className="mt-6 hidden gap-2 text-sm text-slate-700 lg:flex lg:flex-wrap">
                {['Exact platform & direction', 'Clear interchanges', '2026 fares', 'Pink Line ring included'].map(t => (
                  <li key={t} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm">{t}</li>
                ))}
              </ul>
            </div>

            <div className="w-full">
              <JourneyPlanner heading={null} compact />
            </div>
          </div>

          {/* Seasonal highlight: New Year's Eve guides. Remove after the first week of January. */}
          <div className="mx-auto mt-4 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 shadow-sm">
            <p className="font-bold">🎉 New Year&apos;s Eve by metro</p>
            <p className="mt-1">
              <Link href="/blogs/new-year-party-places-gurugram-delhi-noida-nearest-metro" className="font-semibold text-blue-700 underline">Party areas &amp; nearest metro: Cyber Hub, Golf Course Road, HKV, CP, Noida</Link>
              {' · '}
              <Link href="/blogs/delhi-metro-new-year-eve-31-december-timings" className="font-semibold text-blue-700 underline">31 Dec last train &amp; Rajiv Chowk exit</Link>
            </p>
          </div>

          <div ref={statsRef} className="mx-auto mt-4 grid max-w-3xl grid-cols-4 sm:mt-6 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-white/80 py-3 text-center shadow-sm lg:mt-10">
            {stats.map((stat, index) => (
              <div key={index} className="px-1">
                <div className={`text-lg font-bold sm:text-2xl ${stat.color}`}>{stat.number}{stat.suffix}</div>
                <div className="text-[11px] leading-tight text-slate-500 sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Metro Map Section */}
      {/* <section className="bg-white">
        <div>
          <Suspense fallback={<div className="h-[300px] bg-gray-100 rounded-xl animate-pulse" />}>
            {loadMap && <InteractiveMetroMap />}
          </Suspense>
        </div>
      </section> */}

      {/* Service Status Section */}
      <section className="py-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Service Status</h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-sm font-medium">All Systems Operational</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 mb-10">
            {metroLinesData.map((line, index) => (
              <div
                key={index}
                className={`${line.color} rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                    <Train className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-white/90 text-sm">
                    Line {index + 1}
                  </div>
                </div>
                <div className="text-white font-semibold mb-1">{line.name}</div>
                <div className="text-white/80 text-sm">
                  {metroStations[line.name]?.length || 0} stations
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link
                key={index}
                href={feature.link}
                className="group"
              >
                <div className="bg-white rounded-xl p-6 border border-gray-200 hover:border-transparent hover:shadow-xl transition-all duration-300 h-full">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} text-white mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-medium text-sm">
                    <span>Explore feature</span>
                    <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Metro Stations */}
      <section className="py-10 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              Top Delhi Metro Stations for Daily Travel
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Explore the busiest and most important metro stations across Delhi NCR network.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularStations.map((station, index) => (
              <Link
                key={index}
                href={station.link}
                className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-500 transition-all duration-300 shadow-md hover:shadow-2xl"
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 transition duration-300"></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 relative z-10">
                  {station.name}
                </h3>
                <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                  {station.lines.map((line, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium"
                    >
                      {line}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mb-4 relative z-10">
                  {station.desc}
                </p>
                <div className="flex justify-between items-center relative z-10">
                  <span className="text-sm font-medium text-gray-800">
                    👥 {station.daily}
                  </span>
                  <span className="text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/stations"
              className="inline-flex items-center gap-2 bg-white border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition"
            >
              View All Stations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tourist Attractions */}
      <section className="py-12 bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">
              Explore Delhi Metro Routes to Delhi's Icons
            </h2>
            <p className="text-gray-300">
              Reach every major landmark via Delhi Metro
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {touristAttractions.map((attraction, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={attraction.image}
                    srcSet={`${attraction.image.replace('.webp', '-800.webp')} 800w, ${attraction.image} 1200w`}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    alt={attraction.name}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                    {attraction.time}
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {attraction.name}
                  </h3>
                  
                  <div className="flex items-center justify-between text-sm text-gray-300 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {attraction.station}
                    </div>
                    <div className="px-2 py-1 bg-white/10 rounded text-xs">
                      {attraction.line}
                    </div>
                  </div>

                  <Link
                    href={`/route-planner?to=${attraction.station}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
                  >
                    <Navigation className="h-4 w-4" />
                    Get Directions
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download CTA */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Take Delhi Metro Route Planner With You
                </h2>
                <p className="text-gray-600 mb-6">
                  Download our app for real-time updates, digital tickets, and smart route planning on the go.
                </p>
                
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Navigation className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">Live train tracking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <CreditCard className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">Digital smart card</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Map className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">Offline maps</span>
                  </div>
                </div>

                <button className="inline-flex items-center gap-3 bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
                  <Smartphone className="h-5 w-5" />
                  Download App
                </button>
              </div>

              {/* App Mockup */}
              <div className="lg:w-1/2">
                <div className="relative max-w-sm mx-auto">
                  <div className="bg-gray-900 rounded-[40px] p-6 shadow-2xl">
                    <div className="bg-gradient-to-b from-blue-500 to-cyan-500 rounded-[32px] overflow-hidden">
                      <div className="bg-white p-6">
                        <div className="text-center mb-6">
                          <div className="text-lg font-bold text-gray-900">Metro Guide</div>
                          <div className="text-xs text-gray-500">Example route</div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-gray-50 rounded-xl p-4">
                            <div className="text-sm text-gray-600 mb-1">Rajiv Chowk, Yellow Line towards</div>
                            <div className="font-bold text-gray-900">Millennium City Centre Gurugram</div>
                            <div className="text-xs text-blue-600 mt-1">Platform 1 • direct, 21 stops</div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-blue-50 rounded-lg p-3 text-center">
                              <div className="text-xs text-gray-600">Fare</div>
                              <div className="font-bold text-blue-600">₹54</div>
                            </div>
                            <div className="bg-blue-50 rounded-lg p-3 text-center">
                              <div className="text-xs text-gray-600">Time</div>
                              <div className="font-bold text-blue-600">~50 min</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to the route finder, shown once the hero is scrolled away */}
      <a
        href="#find-route"
        aria-hidden={!showFab}
        tabIndex={showFab ? 0 : -1}
        className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:bg-blue-700 ${showFab ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
      >
        <Route className="h-5 w-5" aria-hidden="true" />
        Find route
      </a>

      <Suspense fallback={null}>
        {showSEO && <SEORichContent />}
      </Suspense>
    </div>
  )
}

export default HomeClient
