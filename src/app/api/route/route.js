import { NextResponse } from 'next/server';
import { planJourney } from '../../../lib/metro/router';

export const dynamic = 'force-dynamic';

function respond(origin, destination, time) {
  if (!origin || !destination) {
    return NextResponse.json({ success: false, data: null, error: 'Please provide both origin and destination stations.' }, { status: 400 });
  }
  let startMinutes;
  if (time && /^\d{1,2}:\d{2}$/.test(time)) {
    const [h, m] = time.split(':').map(Number);
    if (h < 24 && m < 60) startMinutes = h * 60 + m;
  }
  const result = planJourney(origin, destination, { startMinutes });
  if (!result.ok) {
    return NextResponse.json({ success: false, data: null, error: result.error }, { status: 400 });
  }
  return NextResponse.json({ success: true, data: result, error: null });
}

/** POST { origin, destination, time?: "HH:MM" } — station id, name, old name or Hindi name. */
export async function POST(req) {
  let body = {};
  try { body = await req.json(); } catch { /* empty body */ }
  return respond(body.origin, body.destination, body.time);
}

/** GET /api/route?from=rajiv-chowk&to=hauz-khas&time=09:30 */
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  return respond(searchParams.get('from'), searchParams.get('to'), searchParams.get('time'));
}
