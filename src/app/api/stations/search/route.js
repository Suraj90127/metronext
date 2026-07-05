import { NextResponse } from 'next/server';
import { metroLines, getHindiName } from '../../../../utils/metroData';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q');
    
    if (!q || q.length < 2) {
      return NextResponse.json({ 
        success: true, 
        data: [],
        message: "Please enter at least 2 characters"
      });
    }

    const allStations = [];
    Object.entries(metroLines).forEach(([lineName, stations]) => {
      stations.forEach((stationName, index) => {
        const existingStation = allStations.find(s => s.name === stationName);
        if (!existingStation) {
          allStations.push({
            id: `${lineName.charAt(0)}${index + 1}`,
            name: stationName,
            line: lineName,
            hindi: getHindiName(stationName)
          });
        }
      });
    });

    const filteredStations = allStations.filter(station =>
      station.name.toLowerCase().includes(q.toLowerCase()) ||
      (station.hindi && station.hindi.toLowerCase().includes(q.toLowerCase()))
    );

    return NextResponse.json({
      success: true,
      data: filteredStations,
      count: filteredStations.length,
      error: null
    });
  } catch (err) {
    console.error("Error searching stations:", err);
    return NextResponse.json({
      success: false,
      data: [],
      error: "Error searching stations"
    }, { status: 500 });
  }
}
