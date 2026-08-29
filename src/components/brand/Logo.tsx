import { cn } from '@/lib/utils';

/**
 * Logotyp OPUKA.
 *
 * Wordmark je konstruovaný — monolineární inskripční verzálky složené
 * z geometrických primitiv, ne vysazený text. Nezávisí tedy na načtení
 * webfontu a v logu nikdy nenastane přeblesk náhradním písmem.
 *
 * Litera „O" je rozdělená vodorovnou linkou: řez kamenným blokem
 * s vrstevní spárou. Odtud jde celý zbytek vizuálního jazyka.
 */

type LogoProps = {
  className?: string;
  /** `full` = značka + wordmark, `wordmark` = jen nápis, `mark` = jen značka. */
  variant?: 'full' | 'wordmark' | 'mark';
  title?: string;
};

const STROKE = 13;

export function Logo({ className, variant = 'full', title = 'OPUKA' }: LogoProps) {
  if (variant === 'mark') return <LogoMark className={className} title={title} />;

  const withMark = variant === 'full';
  const width = withMark ? 664 : 508;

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
        <g transform="translate(0 8) scale(1.625)">
          <MarkShapes />
        </g>
      )}
      <g
        transform={withMark ? 'translate(156 0)' : undefined}
        stroke="currentColor"
        strokeWidth={STROKE}
        strokeLinecap="butt"
      >
        {/* O — kamenný blok s vrstevní spárou */}
        <rect x="13" y="16.5" width="83" height="87" rx="41.5" />
        <path d="M6.5 60H102.5" strokeWidth="11" />
        {/* P */}
        <path d="M126.5 10V110" />
        <path d="M126.5 10H165a26 26 0 0 1 0 52h-38.5" />
        {/* U */}
        <path d="M215.5 10v68" />
        <path d="M285.5 10v68" />
        <path d="M215.5 78a35 32 0 0 0 70 0" />
        {/* K */}
        <path d="M316.5 10V110" />
        <path d="M316.5 62 378 10" />
        <path d="M316.5 62 382 110" />
        {/* A */}
        <path d="M412 110 452 10l40 100" />
        <path d="M427 72h50" strokeWidth="11" />
      </g>
    </svg>
  );
}

function MarkShapes() {
  return (
    <g>
      {/* Blok s odsekaným horním rohem */}
      <path
        d="M4 4h44l12 12v44H4V4Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="miter"
      />
      {/* Vrstvy usazeniny */}
      <path d="M4 26h56M4 42h56" stroke="currentColor" strokeWidth="4" opacity="0.55" />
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
