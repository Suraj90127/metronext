import { NextResponse } from 'next/server';
import { STATION_LIST, stationSummary, NETWORK_VERSION } from '../../../lib/metro/network';

export async function GET() {
  const data = STATION_LIST.map(stationSummary);
  return NextResponse.json({ success: true, data, count: data.length, version: NETWORK_VERSION, error: null });
}
