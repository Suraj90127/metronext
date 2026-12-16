// app/places/qutub-minar/QutubMinarClient.jsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Train, 
  Clock, 
  IndianRupee, 
  MapPin, 
  Camera, 
  Info,
  Calendar,
  Navigation,
  Star,
  Users,
  ExternalLink,
  ChevronRight,
  Sunrise,
  Sunset,
  Shield,
  BookOpen,
  Award,
  Heart,
  Share2,
  Flag,
  Footprints,
  Utensils,
  Landmark,
  Building2,
  Trees,
  Sparkles
} from 'lucide-react';

// Images from public folder
const qutub1 = "/assets/opt/qutub-minar-1.webp";
const qutub2 = "/assets/opt/qutub-minar-2.webp";
const qutub3 = "/assets/opt/qutub-minar-3.webp";
// const qutub4 = "/assets/opt/qutub-minar-4.webp";

const QutubMinarClient = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  // Place data
  const placeData = {
    name: "Qutub Minar",
    subtitle: "UNESCO World Heritage Site • Tallest Brick Minaret • Iconic Landmark",
    shortDescription: "Qutub Minar is the tallest brick minaret in the world, standing at 73 meters. A UNESCO World Heritage Site, it is one of Delhi's most iconic monuments and a masterpiece of Indo-Islamic architecture.",
    
    // Quick info
    nearestMetro: "Qutub Minar",
    metroLine: "Yellow Line",
    distance: "0.5 km",
    openHours: "7:00 AM - 5:00 PM",
    closedDay: "Everyday Open",
    entryFeeIndian: "₹40",
    entryFeeForeigner: "₹600",
    
    // Metro connectivity
    metroStations: [
      { name: "Qutub Minar", line: "Yellow Line", distance: "0.5 km", time: "8 min walk", icon: "🚇" },
      { name: "Saket", line: "Yellow Line", distance: "3.0 km", time: "10 min auto", icon: "🚇" },
      { name: "Malviya Nagar", line: "Yellow Line", distance: "4.0 km", time: "12 min auto", icon: "🚇" }
    ],
    
    // Images
    images: [
      qutub1,
      qutub2,
      qutub3
    ],
    
    // Things to do
    activities: [
      { name: "Explore Minaret Architecture", icon: <Building2 className="h-5 w-5" />, duration: "2-3 hours", description: "Admire the intricate carvings and architecture of the world's tallest brick minaret" },
      { name: "Iron Pillar Visit", icon: <Sparkles className="h-5 w-5" />, duration: "30 min", description: "Visit the famous Iron Pillar that has withstood corrosion for over 1600 years" },
      { name: "Heritage Walk", icon: <Footprints className="h-5 w-5" />, duration: "1.5 hours", description: "Explore the Qutub Complex with ancient ruins and archaeological remains" },
      { name: "Photography Tour", icon: <Camera className="h-5 w-5" />, duration: "2 hours", description: "Capture stunning photos of the minaret and surrounding historical structures" },
      { name: "Garden Exploration", icon: <Trees className="h-5 w-5" />, duration: "1 hour", description: "Walk through the beautiful gardens within the Qutub Complex" }
    ],
    
    // FAQs
    faqs: [
      {
        question: "How do I get to Qutub Minar by metro?",
        answer: "The nearest metro station is Qutub Minar on the Yellow Line, just 0.5 km away (8 min walk). You can also take an auto-rickshaw from the station to the monument entrance."
      },
      {
        question: "What are the timings of Qutub Minar?",
        answer: "Qutub Minar is open from 7:00 AM to 5:00 PM every day. It remains open on all days of the week including weekends and public holidays."
      },
      {
        question: "How much does it cost to visit Qutub Minar?",
        answer: "Entry fee is ₹40 for Indian citizens and ₹600 for foreign tourists. Children below 15 years enter free. The ticket gives access to the entire Qutub Complex."
      },
      {
        question: "What's so special about Qutub Minar?",
        answer: "Qutub Minar is the tallest brick minaret in the world at 73 meters. It's a UNESCO World Heritage Site and features intricate carvings, Arabic inscriptions, and the famous Iron Pillar that has not rusted for over 1600 years."
      },
      {
        question: "Can I climb Qutub Minar?",
        answer: "Climbing the minaret is not allowed for visitors for safety reasons. However, you can explore the entire Qutub Complex and admire the architecture from ground level."
      },
      {
        question: "How long should I spend at Qutub Minar?",
        answer: "Plan for 2-3 hours to explore the minaret, Iron Pillar, Quwwat-ul-Islam Mosque, and other ruins in the complex comfortably. Add extra time for photography and guided tours."
      }
    ],
    
    // Quick info items
    quickInfo: {
      bestTime: "October to March, mornings",
      builtYear: "1192-1220",
      builtBy: "Qutb-ud-din Aibak & Iltutmish",
      height: "73 meters",
      material: "Red Sandstone & Marble",
      unescoYear: "1993",
      style: "Indo-Islamic Architecture"
    },
    
    // Travel tips
    travelTips: [
      "Visit early morning (7-9 AM) to avoid crowds and heat",
      "Wear comfortable walking shoes as the complex is spread out",
      "Carry water and sunscreen, especially during summer",
      "Audio guides available in multiple languages at the entrance",
      "Photography allowed, but drone photography is prohibited",
      "Weekdays are less crowded than weekends"
    ],
    
    // Nearby attractions
    nearbyAttractions: [
      { name: "Mehrauli Archaeological Park", distance: "1.5 km", time: "10 min auto", type: "Heritage Park" },
      { name: "Lotus Temple", distance: "6.0 km", time: "15 min metro", type: "Religious Site" },
      { name: "Sultan Ghari", distance: "3.5 km", time: "12 min auto", type: "Historical Tomb" },
      { name: "Garden of Five Senses", distance: "4.0 km", time: "15 min auto", type: "Garden" }
    ],
    
    // Similar places
    similarPlaces: [
      { name: "Red Fort", distance: "18 km", line: "Violet Line", time: "35 min", description: "UNESCO World Heritage Fort" },
      { name: "Humayun's Tomb", distance: "12 km", line: "Violet Line", time: "30 min", description: "UNESCO World Heritage Tomb" },
      { name: "Tughlaqabad Fort", distance: "8 km", line: "Violet Line", time: "25 min", description: "Ancient Fort Ruins" }
    ],
    
    // Did you know facts
    didYouKnow: [
      "Qutub Minar is the tallest brick minaret in the world at 73 meters",
      "It was built by Qutb-ud-din Aibak and later completed by Iltutmish",
      "The minaret has 5 distinct storeys with intricate carvings",
      "The Iron Pillar inside the complex has not rusted for over 1600 years",
      "Qutub Minar was declared a UNESCO World Heritage Site in 1993",
      "The Quwwat-ul-Islam Mosque inside the complex is the oldest mosque in Delhi"
    ]
  };

  // Historical timeline
  const timeline = [
    { year: "1192", event: "Construction begins by Qutb-ud-din Aibak" },
    { year: "1220", event: "Minaret completed by Iltutmish" },
    { year: "1368", event: "Firoz Shah Tughlaq adds the top storey" },
    { year: "1803", event: "British restoration after earthquake damage" },
    { year: "1993", event: "Declared UNESCO World Heritage Site" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TouristAttraction',
            name: 'Qutub Minar',
            description: 'Qutub Minar is a UNESCO World Heritage Site and the tallest brick minaret in the world, located in Delhi, India.',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Mehrauli',
              addressRegion: 'Delhi',
              addressCountry: 'India',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: '28.5244',
              longitude: '77.1855',
            },
            touristType: 'Heritage Tourism',
            keywords:
              'Qutub Minar Delhi, Qutub Minar nearest metro station, Qutub Minar timings, Qutub Minar entry fee, Qutub Minar Delhi history, Qutub Minar UNESCO World Heritage Site',
          }),
        }}
      />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4 mx-1 text-gray-400" />
            <Link href="/places" className="hover:text-blue-600 transition-colors">Places</Link>
            <ChevronRight className="h-4 w-4 mx-1 text-gray-400" />
            <span className="text-gray-900 font-medium">Qutub Minar</span>
          </div>
        </div>
      </div>

      {/* Hero Section with Image Gallery */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 lg:h-96 group">
                <img 
                  src={placeData.images[selectedImage]} 
                  alt={placeData.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1">
                  <Award className="h-4 w-4 text-yellow-400" />
                  UNESCO World Heritage
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <button 
                    onClick={() => setIsSaved(!isSaved)}
                    className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all"
                  >
                    <Heart className={`h-5 w-5 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
                  </button>
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all">
                    <Share2 className="h-5 w-5 text-gray-700" />
                  </button>
                </div>
              </div>
              
              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-3">
                {placeData.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`rounded-lg overflow-hidden h-16 md:h-20 transition-all ${
                      selectedImage === idx 
                        ? 'ring-2 ring-orange-600 scale-105 shadow-lg' 
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Info Panel */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 lg:p-8 border border-white/20">
              <div>
                <div className="flex items-center gap-2 text-sm text-orange-600 mb-2">
                  <Flag className="h-4 w-4" />
                  <span>UNESCO Heritage • Tallest Brick Minaret</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  {placeData.name}
                </h1>
                <p className="text-gray-600 text-sm lg:text-base mb-4 leading-relaxed">
                  {placeData.shortDescription}
                </p>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-4 my-6">
                <div className="bg-blue-50 rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 text-blue-700 mb-2">
                    <Train className="h-5 w-5" />
                    <span className="text-sm font-medium">Nearest Metro</span>
                  </div>
                  <div className="font-semibold text-gray-900">{placeData.nearestMetro}</div>
                  <div className="text-sm text-gray-600">{placeData.metroLine}</div>
                  <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {placeData.distance} walk
                  </div>
                </div>

                <div className="bg-amber-50 rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 text-amber-700 mb-2">
                    <Clock className="h-5 w-5" />
                    <span className="text-sm font-medium">Open Hours</span>
                  </div>
                  <div className="font-semibold text-gray-900">{placeData.openHours}</div>
                  <div className="text-sm text-gray-600">{placeData.closedDay}</div>
                </div>

                <div className="bg-emerald-50 rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 text-emerald-700 mb-2">
                    <IndianRupee className="h-5 w-5" />
                    <span className="text-sm font-medium">Entry Fee</span>
                  </div>
                  <div className="font-semibold text-gray-900">Indians: {placeData.entryFeeIndian}</div>
                  <div className="text-sm text-gray-600">Foreigners: {placeData.entryFeeForeigner}</div>
                </div>

                <div className="bg-purple-50 rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 text-purple-700 mb-2">
                    <Calendar className="h-5 w-5" />
                    <span className="text-sm font-medium">Best Time</span>
                  </div>
                  <div className="font-semibold text-gray-900">{placeData.quickInfo.bestTime.split(',')[0]}</div>
                  <div className="text-sm text-gray-600">Morning preferred</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/route-planner" className="flex-1 bg-gradient-to-r from-orange-600 to-amber-600 text-white py-3.5 rounded-xl font-medium hover:from-orange-700 hover:to-amber-700 transition-all shadow-lg shadow-orange-200 flex items-center justify-center gap-2">
                  <Navigation className="h-5 w-5" />
                  Get Directions
                </Link>
                <Link href="/route-planner" className="flex-1 bg-gray-100 text-gray-700 py-3.5 rounded-xl font-medium hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
                  <ExternalLink className="h-5 w-5" />
                  View on Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tab Navigation - Modern Pill Design */}
        <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-200 mb-8 overflow-x-auto">
          <div className="flex gap-1 min-w-max">
            {[
              { id: 'overview', label: 'Overview', icon: <Info className="h-5 w-5" /> },
              { id: 'history', label: 'History', icon: <BookOpen className="h-5 w-5" /> },
              { id: 'activities', label: 'Things to Do', icon: <Footprints className="h-5 w-5" /> },
              { id: 'faqs', label: 'FAQs', icon: <Shield className="h-5 w-5" /> },
              { id: 'nearby', label: 'Nearby', icon: <MapPin className="h-5 w-5" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main content - 2 columns */}
              <div className="lg:col-span-2 space-y-8">
                {/* About Section */}
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Info className="h-6 w-6 text-orange-600" />
                    About Qutub Minar
                  </h2>
                  
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                      Qutub Minar is one of Delhi NCR's most popular historical destinations. 
                      Located conveniently near Qutub Minar metro station, it offers easy accessibility 
                      for visitors from all parts of Delhi and NCR.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Qutub Minar stands as one of Delhi's most iconic monuments and a testament 
                      to India's rich architectural heritage. This magnificent minaret, standing at 
                      73 meters, is the tallest brick minaret in the world and showcases the pinnacle 
                      of Indo-Islamic architecture.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      The Qutub Complex surrounds the minaret and includes the Quwwat-ul-Islam Mosque, 
                      the famous Iron Pillar, and several other ancient structures that together tell 
                      the story of Delhi's layered history.
                    </p>
                  </div>

                  {/* Key Features Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-orange-50 transition-colors">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Award className="h-6 w-6 text-orange-700" />
                      </div>
                      <div className="font-medium text-sm">UNESCO Heritage</div>
                      <div className="text-xs text-gray-500">Since 1993</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-amber-50 transition-colors">
                      <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Calendar className="h-6 w-6 text-amber-700" />
                      </div>
                      <div className="font-medium text-sm">Built 1192-1220</div>
                      <div className="text-xs text-gray-500">Qutb-ud-din Aibak</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Building2 className="h-6 w-6 text-emerald-700" />
                      </div>
                      <div className="font-medium text-sm">73 Meters Tall</div>
                      <div className="text-xs text-gray-500">Tallest Brick Minaret</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Sparkles className="h-6 w-6 text-purple-700" />
                      </div>
                      <div className="font-medium text-sm">Iron Pillar</div>
                      <div className="text-xs text-gray-500">1600+ years rust-free</div>
                    </div>
                  </div>
                </div>

                {/* Metro Connectivity */}
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Train className="h-6 w-6 text-orange-600" />
                    Metro Connectivity
                  </h2>
                  
                  <div className="space-y-4">
                    {placeData.metroStations.map((station, idx) => (
                      <div key={idx} className="flex items-center justify-between p-5 bg-gray-50 rounded-xl hover:shadow-md transition-shadow group">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-2xl">
                            {station.icon}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 text-lg">{station.name}</h3>
                            <p className="text-sm text-yellow-700">{station.line}</p>
                            <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {station.distance}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {station.time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700">
                          Directions
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Did You Know */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-6 lg:p-8 border border-orange-100">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Star className="h-6 w-6 text-orange-600" />
                    Did You Know?
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {placeData.didYouKnow.map((fact, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-white/60 rounded-xl">
                        <span className="w-2 h-2 bg-orange-500 rounded-full mt-2"></span>
                        <span className="text-gray-700 text-sm">{fact}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar - 1 column */}
              <div className="space-y-6">
                {/* Quick Info Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Info className="h-5 w-5 text-orange-600" />
                    Quick Information
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Best Time</span>
                      <span className="text-sm font-medium text-gray-900 text-right">{placeData.quickInfo.bestTime}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Built</span>
                      <span className="text-sm font-medium text-gray-900">{placeData.quickInfo.builtYear}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Built By</span>
                      <span className="text-sm font-medium text-gray-900">{placeData.quickInfo.builtBy}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Height</span>
                      <span className="text-sm font-medium text-gray-900">{placeData.quickInfo.height}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Material</span>
                      <span className="text-sm font-medium text-gray-900">{placeData.quickInfo.material}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                      <span className="text-sm text-gray-600">Architectural Style</span>
                      <span className="text-sm font-medium text-gray-900">{placeData.quickInfo.style}</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="text-sm text-gray-600">UNESCO Since</span>
                      <span className="text-sm font-medium text-gray-900">{placeData.quickInfo.unescoYear}</span>
                    </div>
                  </div>
                </div>

                {/* Travel Tips */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Navigation className="h-5 w-5 text-orange-600" />
                    Travel Tips
                  </h3>
                  <ul className="space-y-3">
                    {placeData.travelTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm p-2 bg-orange-50 rounded-lg">
                        <span className="text-orange-500 text-lg">•</span>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weather Widget */}
                <div className="bg-gradient-to-br from-orange-600 to-amber-600 rounded-2xl p-6 text-white">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Sunrise className="h-5 w-5" />
                    Current Weather
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-4xl font-bold">24°C</div>
                      <div className="text-sm opacity-90 mt-1">Pleasant</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">Humidity: 45%</div>
                      <div className="text-sm">Wind: 10 km/h</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
                      <Sunrise className="h-4 w-4 mx-auto mb-1" />
                      <div>Sunrise</div>
                      <div className="font-bold">6:42 AM</div>
                    </div>
                    <div className="bg-white/20 rounded-xl p-3 text-center backdrop-blur-sm">
                      <Sunset className="h-4 w-4 mx-auto mb-1" />
                      <div>Sunset</div>
                      <div className="font-bold">6:08 PM</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* HISTORY TAB */}
          {activeTab === 'history' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {/* Historical Significance */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Historical Significance</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Qutub Minar was built by Qutb-ud-din Aibak, the founder of the Delhi Sultanate, 
                    in 1192 and later completed by his successor Iltutmish. The minaret was built to 
                    commemorate the victory of Muhammad Ghori over the Rajput king Prithviraj Chauhan.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    The Qutub Complex represents the earliest example of Indo-Islamic architecture 
                    in India. The Quwwat-ul-Islam Mosque, built alongside the minaret, is the oldest 
                    mosque in Delhi and showcases the synthesis of Hindu and Islamic architectural styles.
                  </p>
                </div>

                {/* Timeline */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Historical Timeline</h2>
                  <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-amber-500"></div>
                    <div className="space-y-6 pl-12">
                      {timeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-8 top-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
                          <div className="bg-gray-50 p-4 rounded-xl hover:shadow-md transition-shadow">
                            <span className="text-sm font-bold text-orange-700">{item.year}</span>
                            <p className="text-gray-700 mt-1">{item.event}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {/* Architecture Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-4">Architecture Highlights</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></span>
                      <span className="text-sm">5 distinct storeys with intricate carvings</span>
                    </li>
                    <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></span>
                      <span className="text-sm">Balconies supported by Muqarnas corbels</span>
                    </li>
                    <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></span>
                      <span className="text-sm">Quwwat-ul-Islam Mosque - Oldest mosque in Delhi</span>
                    </li>
                    <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></span>
                      <span className="text-sm">Iron Pillar - 7.2m tall, rust-free for 1600+ years</span>
                    </li>
                    <li className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2"></span>
                      <span className="text-sm">Arabic inscriptions and decorative motifs</span>
                    </li>
                  </ul>
                </div>

                {/* Visitor Info */}
                <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
                  <h3 className="font-semibold text-amber-900 mb-3">Visitor Information</h3>
                  <div className="space-y-2 text-sm text-amber-800">
                    <p className="flex items-center gap-2">🎧 Audio guides available at entrance</p>
                    <p className="flex items-center gap-2">📱 Mobile app with self-guided tour</p>
                    <p className="flex items-center gap-2">👨‍👩‍👧 Family-friendly facilities</p>
                    <p className="flex items-center gap-2">♿ Wheelchair accessible</p>
                    <p className="flex items-center gap-2">🅿️ Parking available</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ACTIVITIES TAB */}
          {activeTab === 'activities' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {placeData.activities.map((activity, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-all group">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-100 to-amber-100 rounded-xl flex items-center justify-center text-orange-700 group-hover:scale-110 transition-transform">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">{activity.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-500">{activity.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* FAQS TAB */}
          {activeTab === 'faqs' && (
            <div className="max-w-3xl mx-auto">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Shield className="h-6 w-6 text-orange-600" />
                  Qutub Minar Visitor Guide - FAQs
                </h2>
                <div className="space-y-4">
                  {placeData.faqs.map((faq, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden hover:border-orange-200 transition-colors">
                      <div className="p-4 bg-gray-50 font-medium text-gray-900">
                        {faq.question}
                      </div>
                      <div className="p-4 bg-white text-gray-700 text-sm leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* NEARBY TAB */}
          {activeTab === 'nearby' && (
            <div className="space-y-8">
              {/* Nearby Attractions */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Nearby Attractions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {placeData.nearbyAttractions.map((place, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 hover:shadow-lg transition-all">
                      <h3 className="font-semibold text-gray-900 mb-2">{place.name}</h3>
                      <p className="text-xs text-gray-500 mb-1">{place.type}</p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">📍 {place.distance}</span>
                        <span className="text-gray-600">⏱️ {place.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Similar Places */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Similar Places</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {placeData.similarPlaces.map((place, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-all">
                      <h3 className="font-semibold text-gray-900 mb-2">{place.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{place.description}</p>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Train className="h-4 w-4" />
                          <span>{place.line}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{place.distance} • {place.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Location Map */}
        <div className="mt-10 bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <MapPin className="h-6 w-6 text-orange-600" />
              Location Map
            </h2>
            <a
              href="https://www.google.com/maps/place/Qutub+Minar,+Delhi/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-orange-600 hover:text-orange-800 flex items-center gap-1 bg-orange-50 px-4 py-2 rounded-lg"
            >
              View Larger Map
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="relative h-80 rounded-xl overflow-hidden">
            <iframe
              title="Qutub Minar Delhi Location"
              src="https://www.google.com/maps?q=Qutub+Minar+Delhi&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default QutubMinarClient;