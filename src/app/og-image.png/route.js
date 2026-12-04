import { ImageResponse } from 'next/og';
import { LINES } from '../../lib/metro/network';

export const runtime = 'edge';

const size = { width: 1200, height: 630 };

// Served at /og-image.png (referenced by page metadata).
export function GET() {
  const colors = Object.values(LINES).map(l => l.color);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)', padding: 72, color: 'white', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', fontSize: 34, opacity: 0.8 }}>MetroNext</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 80, fontWeight: 800, lineHeight: 1.05 }}>Delhi Metro Route Finder</div>
          <div style={{ fontSize: 38, marginTop: 20, opacity: 0.9 }}>Line · Platform · Interchange · Stops · Fare</div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {colors.map(c => <div key={c} style={{ width: 80, height: 18, borderRadius: 9, background: c }} />)}
        </div>
      </div>
    ),
    { ...size, headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  );
}
