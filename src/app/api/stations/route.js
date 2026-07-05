import { NextResponse } from 'next/server';
import { metroLines, getHindiName } from '../../../utils/metroData';

export async function GET(req) {
  try {
    const allStations = [];
    
    Object.entries(metroLines).forEach(([lineName, stations]) => {
      stations.forEach((stationName, index) => {
        const existingStation = allStations.find(s => s.name === stationName);
        if (existingStation) {
          if (!existingStation.lines.includes(lineName)) {
            existingStation.lines.push(lineName);
          }
        } else {
          allStations.push({
            id: `${lineName.charAt(0)}${index + 1}`,
            name: stationName,
            lines: [lineName],
            line: lineName,
            hindi: getHindiName(stationName)
          });
        }
      });
    });

    return NextResponse.json({
      success: true,
      data: allStations,
      count: allStations.length,
      error: null
    });
  } catch (err) {
    console.error("Error fetching stations:", err);
    return NextResponse.json({
      success: false,
      data: [],
      error: "Error fetching stations data"
    }, { status: 500 });
  }
}
