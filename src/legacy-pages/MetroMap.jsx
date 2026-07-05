'use client';

import React, { useRef } from 'react';
import { Train } from 'lucide-react';

const map = '/assets/map.png';

function MetroMap() {
  const imageRef = useRef(null);

  return (
    <section className="w-full md:h-screen bg-gray-900 overflow-hidden relative">

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/50 to-transparent">
        <div className="px-4 py-3 flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center shadow-lg">
            <Train className="h-4 w-4 text-white" />
          </div>

          <h1 className="text-white text-lg font-bold">
            Delhi Metro Map 2026
          </h1>
        </div>
      </div>

      {/* Hidden SEO Content */}
      <div className="sr-only">
        <h2>Delhi Metro Route Map with All Stations</h2>
        <p>
          View latest Delhi Metro Map HD including Yellow Line, Blue Line,
          Magenta Line, Airport Express Line, Rajiv Chowk interchange,
          Noida Metro connection and full Delhi NCR metro network.
        </p>
      </div>

      {/* Main Map */}
      <div className="pt-16 flex justify-center">
        <img
          ref={imageRef}
          src={map}
          alt="Delhi Metro Map HD Route Map with Stations and Lines"
          draggable="false"
          className="max-w-full h-auto"
        />
      </div>

    </section>
  );
}

export default MetroMap;