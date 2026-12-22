import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(94,234,212,0.18), #09090b 70%)',
          color: '#ededef',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#5eead4', letterSpacing: 4 }}>PORTFOLIO</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ display: 'flex', fontSize: 40, color: '#a1a1aa', marginTop: 16 }}>
            {`${site.role} · ${site.education.school} · ${site.location}`}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#8a8a93' }}>
          React · Next.js · Node.js · Java · Agentic AI
        </div>
      </div>
    ),
    size,
  );
}
