import { ImageResponse } from 'next/og';

import { site } from '@/content/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${site.name} — ${site.tagline}`;

/**
 * Sdílecí obrázek jako archivní deska: popisové pole nahoře, značka,
 * claim a číselné doklady dole. Stejná kompozice jako hlavička výkresu.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#efeae0',
          color: '#17130f',
          padding: '56px 64px',
          border: '1px solid #cfc6b4',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 20,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: '#6f6558',
            borderBottom: '1px solid #cfc6b4',
            paddingBottom: 20,
          }}
        >
          <span>Kutná Hora · Praha</span>
          <span>Est. {site.founded}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 36 }}>
          <svg viewBox="0 0 64 64" width="104" height="104" fill="none">
            <path
              d="M4 4h44l12 12v44H4V4Z"
              stroke="#17130f"
              strokeWidth="6"
              strokeLinejoin="miter"
            />
            <path d="M4 26h56M4 42h56" stroke="#a8331a" strokeWidth="4" />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 92, letterSpacing: 14, lineHeight: 1 }}>OPUKA</div>
            <div style={{ fontSize: 30, color: '#554c43', marginTop: 14 }}>{site.tagline}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 44, lineHeight: 1.2, maxWidth: 900, color: '#17130f' }}>
            Restaurování je řemeslo s laboratoří.
          </div>
          <div
            style={{
              display: 'flex',
              gap: 48,
              marginTop: 34,
              paddingTop: 22,
              borderTop: '1px solid #cfc6b4',
              fontSize: 22,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#6f6558',
            }}
          >
            <span>
              <span style={{ color: '#a8331a' }}>214</span> akcí
            </span>
            <span>
              <span style={{ color: '#a8331a' }}>61</span> NKP
            </span>
            <span>
              <span style={{ color: '#a8331a' }}>9</span> licencí MK ČR
            </span>
            <span>
              <span style={{ color: '#a8331a' }}>20</span> let
            </span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
