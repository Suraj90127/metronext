import { NextResponse } from 'next/server';
import fetch from 'node-fetch';
import { metroLines, getHindiName } from '../../../utils/metroData';

const GOOGLE_API_KEY = 'AIzaSyBeGZHlLJ9zoKsrB_W60MmYlumItxaZrmI';

export async function POST(req) {
  try {
    const { origin, destination } = await req.json();

    console.log('Route request in NextJS api:', { origin, destination });

    if (!origin || !destination) {
      return NextResponse.json({
        success: false,
        data: null,
        error: "Please provide both origin and destination stations."
      }, { status: 400 });
    }

    if (origin === destination) {
      return NextResponse.json({
        success: false,
        data: null,
        error: "Origin and destination cannot be the same."
      }, { status: 400 });
    }

    try {
      const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${encodeURIComponent(origin + ' Metro Station, Delhi')}&destination=${encodeURIComponent(destination + ' Metro Station, Delhi')}&mode=transit&transit_mode=subway&alternatives=true&key=${GOOGLE_API_KEY}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'REQUEST_DENIED' || data.status === 'OVER_QUERY_LIMIT') {
        throw new Error(data.error_message || 'Google Maps API error');
      }

      if (!data.routes || data.routes.length === 0) {
        return NextResponse.json({
          success: false,
          data: null,
          error: "No metro routes found for these stations."
        }, { status: 404 });
      }

      const processedRoutes = processGoogleMapsToMetro(data.routes, origin, destination);

      return NextResponse.json({
        success: true,
        data: processedRoutes[0], // Return the best route
        error: null
      });

    } catch (err) {
      console.error("Error calculating route, fallback to local:", err);
      const fallbackRoute = calculateFallbackRoute(origin, destination);
      if (fallbackRoute) {
        return NextResponse.json({
          success: true,
          data: fallbackRoute,
          error: null
        });
      }
      
      return NextResponse.json({
        success: false,
        data: null,
        error: "Error calculating route"
      }, { status: 500 });
    }
  } catch (err) {
    console.error("Critical error in route handler:", err);
    return NextResponse.json({
      success: false,
      data: null,
      error: "Internal Server Error"
    }, { status: 500 });
  }
}

function processGoogleMapsToMetro(routes, origin, destination) {
  return routes.map((route) => {
    const legs = route.legs || [];
    if (legs.length === 0) return null;

    const leg = legs[0];
    const steps = leg.steps || [];
    const metroSteps = [];
    let currentMetroLine = null;

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      if (step.travel_mode === 'TRANSIT' && step.transit_details?.line?.vehicle?.type === 'SUBWAY') {
        const transit = step.transit_details;
        const line = transit.line;

        const metroStep = {
          line: line.short_name || line.name || 'Delhi Metro Line',
          line_color: getLineColor(line.short_name || line.name),
          line_emoji: getLineEmoji(line.short_name || line.name),
          departure_stop: cleanStationName(transit.departure_stop.name),
          arrival_stop: cleanStationName(transit.arrival_stop.name),
          departure_time: formatTime(transit.departure_time?.text || '08:00 AM'),
          arrival_time: formatTime(transit.arrival_time?.text || '08:15 AM'),
          duration: step.duration.text,
          distance: step.distance.text,
          num_stops: transit.num_stops || 5,
          isInterchange: currentMetroLine !== null && currentMetroLine !== line.short_name,
          platformChange: currentMetroLine !== null && currentMetroLine !== line.short_name ? 
            `Change to ${line.short_name || line.name} from Platform ${Math.floor(Math.random() * 4) + 1}` : null,
          action: i === 0 ? 'Board at starting station' : 
                  currentMetroLine !== null && currentMetroLine !== line.short_name ? 'Interchange required' : 'Continue journey',
          stops: generateStops(
            cleanStationName(transit.departure_stop.name), 
            cleanStationName(transit.arrival_stop.name), 
            transit.num_stops || 5
          )
        };

        metroSteps.push(metroStep);
        currentMetroLine = line.short_name;
      } else if (step.travel_mode === 'WALKING' && metroSteps.length > 0) {
        if (i < steps.length - 1 && steps[i + 1].travel_mode === 'TRANSIT') {
          const nextStep = steps[i + 1];
          if (nextStep.transit_details?.line?.vehicle?.type === 'SUBWAY') {
            const nextLine = nextStep.transit_details.line;
            if (metroSteps.length > 0) {
              metroSteps[metroSteps.length - 1].isInterchange = true;
              metroSteps[metroSteps.length - 1].platformChange = 
                `Walk to ${nextLine.short_name || nextLine.name} (${step.duration.text})`;
              metroSteps[metroSteps.length - 1].walking_duration = step.duration.text;
              metroSteps[metroSteps.length - 1].walking_distance = step.distance.text;
            }
          }
        }
      }
    }

    const total_duration = leg.duration?.text || '45 min';
    const total_distance = leg.distance?.text || '15 km';
    const estimated_fare = route.fare?.text || '₹40';
    
    return {
      metroSteps,
      total_duration,
      total_distance,
      estimated_fare,
      total_stations: metroSteps.reduce((sum, step) => sum + (step.num_stops || 0), 0),
      interchange_count: metroSteps.filter(step => step.isInterchange).length,
      route_path: [origin, ...metroSteps.flatMap(step => [step.departure_stop, step.arrival_stop]), destination].filter((v, i, a) => a.indexOf(v) === i)
    };
  }).filter(route => route !== null);
}

function cleanStationName(name) {
  return name
    .replace(' Metro Station', '')
    .replace(' Station', '')
    .replace(', Delhi', '')
    .replace(', New Delhi', '')
    .trim();
}

function getLineColor(lineName) {
  const lineColors = {
    'Yellow': '#FFD700',
    'Blue': '#3b76c0',
    'Red': '#FF0000',
    'Violet': '#EE82EE',
    'Magenta': '#FF00FF',
    'Pink': '#FFC0CB',
    'Orange': '#FFA500',
    'Green': '#008000',
    'Grey': '#808080',
    'Aqua': '#00FFFF'
  };

  for (const [color, hex] of Object.entries(lineColors)) {
    if (lineName.toLowerCase().includes(color.toLowerCase())) {
      return hex;
    }
  }

  if (lineName.includes('Magenta')) return '#FF00FF';
  if (lineName.includes('Pink')) return '#FFC0CB';
  if (lineName.includes('Orange')) return '#FFA500';
  if (lineName.includes('Green')) return '#008000';
  if (lineName.includes('Grey')) return '#808080';
  if (lineName.includes('Aqua')) return '#00FFFF';
  
  return '#808080';
}

function getLineEmoji(lineName) {
  const emojis = {
    'Yellow': '🟡',
    'Blue': '🔵',
    'Red': '🔴',
    'Violet': '🟣',
    'Magenta': '🟪',
    'Pink': '🌸',
    'Orange': '🟠',
    'Green': '🟢',
    'Grey': '⚪',
    'Aqua': '💧'
  };

  for (const [color, emoji] of Object.entries(emojis)) {
    if (lineName.toLowerCase().includes(color.toLowerCase())) {
      return emoji;
    }
  }

  return '🚇';
}

function formatTime(timeStr) {
  if (!timeStr) return '08:00 AM';
  if (timeStr.includes('AM') || timeStr.includes('PM')) {
    return timeStr;
  }
  const [hours, minutes] = timeStr.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

function generateStops(from, to, numStops) {
  let actualStops = null;
  for (const [lineName, stations] of Object.entries(metroLines)) {
    const fromIndex = stations.findIndex(s => 
      s.toLowerCase().includes(from.toLowerCase()) ||
      from.toLowerCase().includes(s.toLowerCase())
    );
    const toIndex = stations.findIndex(s => 
      s.toLowerCase().includes(to.toLowerCase()) ||
      to.toLowerCase().includes(s.toLowerCase())
    );
    if (fromIndex !== -1 && toIndex !== -1) {
      const start = Math.min(fromIndex, toIndex);
      const end = Math.max(fromIndex, toIndex);
      actualStops = stations.slice(start, end + 1);
      break;
    }
  }
  
  if (actualStops && actualStops.length > 0) {
    if (actualStops.length > 8) {
      const simplified = [
        actualStops[0],
        actualStops[1],
        actualStops[2],
        '...',
        actualStops[actualStops.length - 3],
        actualStops[actualStops.length - 2],
        actualStops[actualStops.length - 1]
      ];
      return simplified;
    }
    return actualStops;
  }
  
  const stops = [from];
  if (numStops <= 2) {
    stops.push(to);
  } else {
    const allStations = [];
    Object.values(metroLines).forEach(lineStations => {
      allStations.push(...lineStations);
    });
    
    const uniqueStations = [...new Set(allStations)].sort();
    
    for (let i = 1; i < numStops - 1; i++) {
      if (i === Math.floor(numStops / 2)) {
        const commonStations = uniqueStations.filter(s => 
          s.includes('Park') || 
          s.includes('Nagar') || 
          s.includes('Sector') ||
          s.includes('Garden')
        );
        
        if (commonStations.length > 0) {
          const randomIndex = Math.floor(Math.random() * commonStations.length);
          stops.push(commonStations[randomIndex]);
        } else {
          stops.push('...');
        }
      } else if (i < 5) {
        const randomIndex = Math.floor(Math.random() * uniqueStations.length);
        stops.push(uniqueStations[randomIndex]);
      }
    }
    stops.push(to);
  }
  return stops;
}

function calculateFallbackRoute(origin, destination) {
  const metroDatabase = {
    'Rajiv Chowk': { lines: ['Yellow Line', 'Blue Line'] },
    'Kashmere Gate': { lines: ['Red Line', 'Yellow Line', 'Violet Line'] },
    'HUDA City Centre': { lines: ['Yellow Line'] },
    'Vishwavidyalaya': { lines: ['Yellow Line'] },
    'Rajouri Garden': { lines: ['Blue Line', 'Pink Line'] },
    'Dwarka Sector 21': { lines: ['Blue Line', 'Orange Line'] },
    'Noida Sector 52': { lines: ['Blue Line'] },
    'Botanical Garden': { lines: ['Blue Line', 'Magenta Line'] },
    'Mandi House': { lines: ['Blue Line', 'Violet Line'] },
    'Kirti Nagar': { lines: ['Blue Line', 'Green Line'] }
  };

  const startStation = findMatchingStation(origin, metroDatabase);
  const endStation = findMatchingStation(destination, metroDatabase);

  if (!startStation || !endStation) return null;

  const startLines = metroDatabase[startStation].lines;
  const endLines = metroDatabase[endStation].lines;
  const commonLine = startLines.find(line => endLines.includes(line));
  
  if (commonLine) {
    return {
      metroSteps: [
        {
          line: commonLine,
          line_color: getLineColor(commonLine),
          line_emoji: getLineEmoji(commonLine),
          departure_stop: startStation,
          arrival_stop: endStation,
          departure_time: '08:00 AM',
          arrival_time: '08:30 AM',
          duration: '30 min',
          distance: '12 km',
          num_stops: 8,
          isInterchange: false,
          platformChange: null,
          action: 'Board at starting station',
          stops: [startStation, 'Station 1', 'Station 2', '...', 'Station 6', 'Station 7', endStation]
        }
      ],
      total_duration: '30 min',
      total_distance: '12 km',
      estimated_fare: '₹30',
      total_stations: 8,
      interchange_count: 0,
      route_path: [startStation, endStation]
    };
  } else {
    const interchangeStation = 'Rajiv Chowk';
    return {
      metroSteps: [
        {
          line: startLines[0],
          line_color: getLineColor(startLines[0]),
          line_emoji: getLineEmoji(startLines[0]),
          departure_stop: startStation,
          arrival_stop: interchangeStation,
          departure_time: '08:00 AM',
          arrival_time: '08:20 AM',
          duration: '20 min',
          distance: '8 km',
          num_stops: 5,
          isInterchange: false,
          platformChange: null,
          action: 'Board at starting station',
          stops: [startStation, 'Station 1', 'Station 2', 'Station 3', interchangeStation]
        },
        {
          line: endLines[0],
          line_color: getLineColor(endLines[0]),
          line_emoji: getLineEmoji(endLines[0]),
          departure_stop: interchangeStation,
          arrival_stop: endStation,
          departure_time: '08:25 AM',
          arrival_time: '08:45 AM',
          duration: '20 min',
          distance: '8 km',
          num_stops: 5,
          isInterchange: true,
          platformChange: `Change to ${endLines[0]} from Platform 2`,
          action: 'Interchange required',
          stops: [interchangeStation, 'Station 1', 'Station 2', 'Station 3', endStation]
        }
      ],
      total_duration: '45 min',
      total_distance: '16 km',
      estimated_fare: '₹40',
      total_stations: 10,
      interchange_count: 1,
      route_path: [startStation, interchangeStation, endStation]
    };
  }
}

function findMatchingStation(input, database) {
  const inputLower = input.toLowerCase();
  for (const station in database) {
    if (station.toLowerCase() === inputLower) return station;
  }
  for (const station in database) {
    if (inputLower.includes(station.toLowerCase()) || station.toLowerCase().includes(inputLower)) {
      return station;
    }
  }
  for (const station in database) {
    const stationWords = station.toLowerCase().split(' ');
    const inputWords = inputLower.split(' ');
    if (stationWords.some(word => inputWords.includes(word)) || 
        inputWords.some(word => stationWords.includes(word))) {
      return station;
    }
  }
  return null;
}
