import { ImageResponse } from 'next/og';
import { LINES } from '../../lib/metro/network';

export const runtime = 'edge';

const size = { width: 1200, height: 630 };

// Served at /og-image.png. Optional ?title=...&tag=... for per-page share images (blog posts).
export function GET(request) {
  const params = new URL(request.url).searchParams;
  const title = (params.get('title') || 'Delhi Metro Route Finder').slice(0, 90);
  const tag = (params.get('tag') || '').slice(0, 40);
  const colors = Object.values(LINES).map(l => l.color);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)', padding: 72, color: 'white', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 34 }}>
          <div style={{ display: 'flex', opacity: 0.85 }}>MyDelhi Metro</div>
          {tag && <div style={{ display: 'flex', fontSize: 26, padding: '6px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.15)' }}>{tag}</div>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: title.length > 40 ? 64 : 80, fontWeight: 800, lineHeight: 1.08 }}>{title}</div>
          {!params.get('title') && <div style={{ fontSize: 38, marginTop: 20, opacity: 0.9 }}>Line · Platform · Interchange · Stops · Fare</div>}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {colors.map(c => <div key={c} style={{ width: 80, height: 18, borderRadius: 9, background: c }} />)}
        </div>
      </div>
    ),
    { ...size, headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  );
}
