import { ImageResponse } from 'next/og';

export const runtime = 'edge';

// Image metadata
export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#EEF7F0',
          borderRadius: '24px',
          border: '4px solid rgba(29, 125, 62, 0.1)',
        }}
      >
        <svg width="100" height="100" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 6L6 14.5H9V24H14V19H18V24H23V14.5H26L16 6Z" fill="#1D7D3E"/>
          <path d="M6 18C10 18 12 21 16 21C20 21 22 18 26 18" stroke="#EEF7F0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    ),
    { ...size }
  );
}
