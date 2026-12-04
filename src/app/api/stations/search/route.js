import { NextResponse } from 'next/server';
import { searchStations, stationSummary } from '../../../../lib/metro/network';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const q = new URL(req.url).searchParams.get('q') || '';
  if (q.trim().length < 2) {
    return NextResponse.json({ success: true, data: [], message: 'Please enter at least 2 characters' });
  }
  const data = searchStations(q, 20).map(({ station, matched }) => ({ ...stationSummary(station), matched }));
  return NextResponse.json({ success: true, data, count: data.length, error: null });
}
