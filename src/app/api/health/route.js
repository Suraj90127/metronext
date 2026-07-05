import { NextResponse } from 'next/server';

export async function GET(req) {
  return NextResponse.json({ 
    status: 'OK', 
    message: 'Metro Route Planner API is running',
    timestamp: new Date().toISOString(),
    apiKey: 'Configured'
  });
}
