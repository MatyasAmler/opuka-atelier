import { cn } from '@/lib/utils';

/**
 * Logotyp OPUKA.
 *
 * Wordmark je konstruovaný — monolineární inskripční verzálky složené
 * z geometrických primitiv, ne vysazený text. Nezávisí tedy na načtení
 * webfontu a v logu nikdy nenastane přeblesk náhradním písmem.
 *
 * Litera „O" je přerušená v ose ve dvou místech: ložná spára mezi dvěma
 * kamennými kvádry. Značka pak tutéž myšlenku opakuje jako blok
 * s odsekaným rohem a vrstvami usazeniny.
 *
 * Rozestupy jsou optické, ne metrické — „A" a „K" mají užší postranní
 * pásmo než dříky, protože je diagonály opticky rozšiřují.
 */

type LogoProps = {
  className?: string;
  /** `full` = značka + wordmark, `wordmark` = jen nápis, `mark` = jen značka. */
  variant?: 'full' | 'wordmark' | 'mark';
  title?: string;
};

const STROKE = 13;
const WORDMARK_W = 496;
const MARK_OFFSET = 152;

export function Logo({ className, variant = 'full', title = 'OPUKA' }: LogoProps) {
  if (variant === 'mark') return <LogoMark className={className} title={title} />;

  const withMark = variant === 'full';
  const width = withMark ? MARK_OFFSET + WORDMARK_W : WORDMARK_W;

  return (
    <svg
      viewBox={`0 0 ${width} 120`}
      className={cn('h-auto', className)}
      role="img"
      aria-label={title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {withMark && (
        <g transform="translate(0 10) scale(1.5625)">
          <MarkShapes />
        </g>
      )}
      <g
        transform={withMark ? `translate(${MARK_OFFSET} 0)` : undefined}
        stroke="currentColor"
        strokeWidth={STROKE}
        strokeLinecap="butt"
      >
        {/* O — kruh přerušený ložnou spárou v ose */}
        <path d="M13.16 56.12a44.5 44.5 0 0 1 88.67 0" />
        <path d="M13.16 63.88a44.5 44.5 0 0 0 88.67 0" />
        {/* P */}
        <path d="M131 10v100" />
        <path d="M131 10h38a26 26 0 0 1 0 52h-38" />
        {/* U */}
        <path d="M224 10v68" />
        <path d="M294 10v68" />
        <path d="M224 78a35 32 0 0 0 70 0" />
        {/* K */}
        <path d="M323 10v100" />
        <path d="m323 62 61-52" />
        <path d="m323 62 65 48" />
        {/* A */}
        <path d="m401 110 40-100 40 100" />
        <path d="M416 72h50" strokeWidth="11" />
      </g>
    </svg>
  );
}

function MarkShapes() {
  return (
    <g>
      {/* Blok s odsekaným horním rohem */}
      <path
        d="M4 4h40l16 16v40H4V4Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="miter"
      />
      {/* Vrstvy usazeniny */}
      <path d="M4 28h56M4 44h56" stroke="currentColor" strokeWidth="4" opacity="0.5" />
    </g>
  );
}

export function LogoMark({ className, title = 'OPUKA' }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('h-auto', className)}
      role="img"
      aria-label={title}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <MarkShapes />
    </svg>
  );
}
