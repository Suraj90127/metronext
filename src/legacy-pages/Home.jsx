
import { lazy, Suspense } from 'react';
import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  Map, CreditCard, 
  Train, Navigation, Smartphone, 
  MapPin, Globe,
  ChevronRight, Play, Route, Ticket,
  TicketCheck,
  ArrowRight
} from 'lucide-react'
import OIP2 from '../assets/OIP2.png'
import lotus from '../assets/Lotus.webp'
import qutub from '../assets/Qutb-Minar.jpg'
import indiaGate from '../assets/indiaget.jpg'
import redFort from '../assets/redfort.jpg'
// import InteractiveMetroMap from './InteractiveMetroMap'
const InteractiveMetroMap = lazy(() => import('./InteractiveMetroMap'));
import { metroLinesData, metroStations } from '../utils/metroDataConfig'

const SEORichContent = lazy(() => import('../components/SEORichContent'));

const Home = () => {

   // Counter animation state
  const [showSEO, setShowSEO] = useState(false);
  const [loadMap, setLoadMap] = useState(false);
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const targetValues = [289, 12, 390, 2.8];
  const duration = 2000; // 2 seconds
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
    if (window.scrollY > 800) {
      setLoadMap(true);
      window.removeEventListener('scroll', onScroll);
    }
  };
  window.addEventListener('scroll', onScroll);
  return () => window.removeEventListener('scroll', onScroll);
}, []);


  const features = [
    {
      icon: <Route className="h-6 w-6" />,
      title: 'Route Planner',
      description: 'AI-powered route suggestions with real-time info',
      link: '/route-planner',
      color: 'from-blue-600 to-cyan-500',
    },
    {
      icon: <Map className="h-6 w-6" />,
      title: 'Live Network',
      description: 'Interactive Delhi Metro map with train positions',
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
      link: '/tourist-info',
      color: 'from-amber-600 to-orange-500',
    }
  ]

  const touristAttractions = [
    {
      name: 'Lotus Temple',
      station: 'Kalkaji Mandir',
      line: 'Magenta Line',
      time: '12 min',
      color: 'bg-gradient-to-br from-pink-50 to-rose-50',
      image: lotus
    },
    {
      name: 'Qutub Minar',
      station: 'Qutub Minar',
      line: 'Yellow Line',
      time: '25 min',
      color: 'bg-gradient-to-br from-amber-50 to-orange-50',
      image: qutub
    },
    {
      name: 'India Gate',
      station: 'Central Secretariat',
      line: 'Yellow Line',
      time: '5 min',
      color: 'bg-gradient-to-br from-red-50 to-pink-50',
      image: indiaGate
    },
    {
      name: 'Red Fort',
      station: 'Chandni Chowk',
      line: 'Yellow Line',
      time: '15 min',
      color: 'bg-gradient-to-br from-orange-50 to-red-50',
      image: redFort
    }
  ]

 

  useEffect(() => {
  const t = setTimeout(() => setShowSEO(true), 6000);
  return () => clearTimeout(t);
}, []);

  

  useEffect(() => {
  const timer = setTimeout(() => {
    startCounters();
  }, 3000); // 5 seconds delay

  return () => clearTimeout(timer);
}, []);


  // Counter animation function
  const startCounters = () => {
    const startTime = Date.now();
    
    const updateCounters = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Smooth easing function
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
      const easedProgress = easeOutCubic(progress);
      
      const newCounters = targetValues.map((target, index) => {
        if (index === 3) { // Daily Riders (decimal)
          return parseFloat((target * easedProgress).toFixed(1));
        }
        return Math.floor(target * easedProgress);
      });
      
      setCounters(newCounters);
      
      if (progress < 1) {
        requestAnimationFrame(updateCounters);
      } else {
        // Ensure final values
        setCounters(targetValues);
      }
    };
    
    requestAnimationFrame(updateCounters);
  };

  // Stats with animated values
  const stats = [
    { 
      number: counters[0], 
      label: 'Stations', 
      color: 'text-blue-600', 
      suffix: '' 
    },
    { 
      number: counters[1], 
      label: 'Lines', 
      color: 'text-emerald-600', 
      suffix: '' 
    },
    { 
      number: counters[2], 
      label: 'KM Network', 
      color: 'text-violet-600', 
      suffix: '+' 
    },
    { 
      number: counters[3], 
      label: 'Daily Riders', 
      color: 'text-amber-600', 
      suffix: 'M' 
    }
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




  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Helmet>
        <title>Delhi Metro Route Planner, Fare & Stations | My Delhi Metro Guide</title>
        <meta
          name="description"
          content="Plan Delhi Metro journeys with route finder, fare calculator, station details, and metro map. Unofficial Delhi NCR metro guide for daily commuters and tourists."
        />
        <meta
          name="keywords"
          content="Delhi Metro route planner, Delhi metro fare calculator, DMRC stations, Delhi metro map, metro route finder Delhi NCR"
        />
        <meta property="og:title" content="Delhi Metro Route Planner and Fare Calculator" />
        <meta
          property="og:description"
          content="Find the fastest Delhi Metro routes, fares, interchange stations, and travel tips."
        />
        <meta property="og:url" content="https://www.mydelhimetro.in/" />
        <meta name="twitter:title" content="Delhi Metro Route Planner and Fare Calculator" />
        <meta
          name="twitter:description"
          content="Route finder, fare details, and station-wise Delhi Metro information."
        />
        <link rel="canonical" href="https://www.mydelhimetro.in/" />
      </Helmet>
        <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What are Delhi Metro operating hours?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Delhi Metro operates from 5:00 AM to 11:30 PM on all days. On special occasions like Republic Day and Independence Day, timings may be extended."
              }
            },
            {
              "@type": "Question",
              "name": "How much does Delhi Metro cost?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Delhi Metro fares range from ₹10 to ₹60 depending on distance traveled. Smart card users get a 10% discount on every journey."
              }
            },
            {
              "@type": "Question",
              "name": "Is there WiFi on Delhi Metro?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, free high-speed WiFi is available at all Delhi Metro stations. Users can access up to 30 minutes of free WiFi per day."
              }
            }
          ]
        })}
      </script>

      {/* Modern Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-blue-900">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid"></div>
        
        <div className="container relative mx-auto px-4 py-5 md:py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            {/* Left Content */}
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative h-2 w-2 rounded-full bg-red-500"></span>
                </span>
                <span className="text-sm text-gray-300">Live Updates Active</span>
              </div>
              <h1 className="mb-3">
                <span className="block text-4xl italic md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200 mb-1 leading-tight tracking-tight [-webkit-text-stroke:2px_rgba(255,255,255,0.1)]">
                  Smart Travel
                </span>
                <span className="block text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 mb-0 italic">
                  Made Simple
                </span>
              </h1>
              <p className="text-gray-300 text-[16px] mb-8 max-w-lg italic">
                Navigate Delhi Metro with ease. Real-time Delhi Metro routes, fare calculator, and everything you need for a seamless journey.
              </p>
              
              {/* Quick Stats with Counter Animation */}
              <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                    <div className={`text-2xl font-bold ${stat.color}`}>
                      {stat.number}
                      {stat.suffix}
                    </div>
                    <div className="text-sm text-gray-400 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-10 md:mt-16">
                <Link
                  to="/route-planner"
                  className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <Play className="h-5 w-5" />
                  Plan Your Route
                  <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>

               <button 
              onClick={() => {
                // WhatsApp number with country code
                const phoneNumber = '919650855800'; // Remove + sign
                // Pre-filled message
                const message = encodeURIComponent('Hi, I want to book Delhi Metro tickets. Can you help me?');
                // WhatsApp URL
                const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
                // Open WhatsApp in new tab
                window.open(whatsappURL, '_blank');
              }}
              className="group bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-4 rounded-xl font-semibold hover:bg-white/15 transition-all duration-300 flex items-center justify-center gap-3"
            >
              <TicketCheck className="h-5 w-5" />
              Book Tickets
            </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 hidden md:block">
              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden">
                 <img
                    src={OIP2}
                    alt="Delhi Metro Network Map"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    width="800"
                    height="500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
                </div>
                
                {/* Floating Card */}
                <div className="absolute -bottom-11 -right-4 bg-white rounded-l-xl shadow-2xl p-2 max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-1 rounded-lg">
                      <Navigation className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Fastest Route</div>
                      {/* <div className="text-sm text-gray-600">Rajiv Chowk to CP</div> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Metro Map Section */}
      <section className=" bg-white">
        <div className="">
          
        <Suspense fallback={<div className="h-[300px] bg-gray-100 rounded-xl animate-pulse" />}>
          {loadMap && <InteractiveMetroMap />}
        </Suspense>
        </div>
      </section>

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

          {/* Metro Lines Grid */}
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

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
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

          {/* Section Heading */}
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              Top Delhi Metro Stations for Daily Travel
            </h2>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
              Explore the busiest and most important metro stations across Delhi NCR network.
            </p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {popularStations.map((station, index) => (
              <Link
                key={index}
                to={station.link}
                className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-500 transition-all duration-300 shadow-md hover:shadow-2xl"
              >

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 transition duration-300"></div>

                {/* Station Name */}
                <h3 className="text-lg font-semibold text-gray-900 mb-3 relative z-10">
                  {station.name}
                </h3>

                {/* Metro Lines */}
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

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 relative z-10">
                  {station.desc}
                </p>

                {/* Footer */}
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

             {/* View All Button */}
        <div className="text-center mt-10">
          <Link
            to="/stations"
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
                    alt={attraction.name}
                    loading="lazy"
                    width="400"
                    height="300"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* <img
                    src={attraction.image}
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  /> */}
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
                    to={`/route-planner?to=${attraction.station}`}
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
                          <div className="text-xs text-gray-500">Delhi Metro Official</div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="bg-gray-50 rounded-xl p-4">
                            <div className="text-sm text-gray-600 mb-1">Next train to</div>
                            <div className="font-bold text-gray-900">Huda City Center</div>
                            <div className="text-xs text-blue-600 mt-1">Platform 2A • 4 mins</div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-blue-50 rounded-lg p-3 text-center">
                              <div className="text-xs text-gray-600">Fare</div>
                              <div className="font-bold text-blue-600">₹40</div>
                            </div>
                            <div className="bg-blue-50 rounded-lg p-3 text-center">
                              <div className="text-xs text-gray-600">Time</div>
                              <div className="font-bold text-blue-600">28 min</div>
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

      {/* Floating Action Button */}
      <Link to="/route-planner">
        <div className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-3 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-2 group">
          <Route className="h-5 w-5" />
          <span className="font-semibold">Plan Route</span>
          <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
         {/* Add SEO Rich Content at the bottom */}
      {/* <SEORichContent /> */}

      <Suspense fallback={null}>
       {showSEO && <SEORichContent />}
      </Suspense>


      {/* Add microdata to existing elements */}
      <div itemScope itemType="https://schema.org/WebPage">
        <meta itemProp="name" content="Delhi Metro Route Planner" />
        <meta itemProp="description" content="Official Delhi Metro route planner with real-time information and complete metro guide" />
      </div>

    </div>
  )
}

export default Home