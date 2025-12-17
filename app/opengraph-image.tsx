import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'MediCare Hospital - Healthcare Excellence';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0ea5e9',
          backgroundImage: 'linear-gradient(135deg, #0ea5e9 0%, #0369a1 100%)',
        }}
      >
        {/* Logo/Icon */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 40,
          }}
        >
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
          >
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: 'white',
            marginBottom: 20,
            textAlign: 'center',
          }}
        >
          MediCare Hospital
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: 'rgba(255, 255, 255, 0.9)',
            textAlign: 'center',
          }}
        >
          Healthcare Excellence • 24/7 Emergency Services
        </div>

        {/* Bottom decoration */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            display: 'flex',
            gap: 20,
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 18,
          }}
        >
          <span>🏥 50+ Specialists</span>
          <span>•</span>
          <span>⭐ Top Rated Care</span>
          <span>•</span>
          <span>📍 Jakarta, Indonesia</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
