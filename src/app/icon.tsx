import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

/** Favicon: značka OPUKA — blok s odsekaným rohem a vrstvami usazeniny. */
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
          background: '#17130f',
        }}
      >
        <svg viewBox="0 0 64 64" width="360" height="360" fill="none">
          <path d="M4 4h44l12 12v44H4V4Z" stroke="#efeae0" strokeWidth="6" strokeLinejoin="miter" />
          <path d="M4 26h56M4 42h56" stroke="#a8331a" strokeWidth="4" />
        </svg>
      </div>
    ),
    size,
  );
}
