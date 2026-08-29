import { cn } from '@/lib/utils';

/**
 * Vlastní ikonografie. 24 × 24, tah 1,25 px, ostré konce, bez výplní —
 * kreslené jako technický výkres, ne jako obecná UI sada.
 */

const paths = {
  sonda: 'M4 20 20 4M14 4h6v6M4 14v6h6M9 15l6-6',
  kladivo: 'M3 21 12 12M9.5 9.5 14 5l2 2 3-3 2 2-3 3 2 2-4.5 4.5-6-6Z',
  mikroskop: 'M8 20h12M10 20a6 6 0 0 0 8-8M12 4h4v6h-4zM14 10v4M6 16h6M10 4h-1',
  vrstva: 'M3 8h18M3 13h18M3 18h18M3 8V5h18v3',
  klenba: 'M3 21V12a9 9 0 0 1 18 0v9M8 21v-9a4 4 0 0 1 8 0v9',
  portal: 'M4 21V9l8-6 8 6v12M9 21v-7a3 3 0 0 1 6 0v7',
  socha: 'M12 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM9 21l1-8-2-2 4-3 4 3-2 2 1 8M5 21h14',
  zdivo: 'M3 4h18v16H3zM3 9.33h18M3 14.67h18M9 4v5.33M15 9.33v5.34M9 14.67V20',
  dokument: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  licence: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4',
  mapa: 'M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  telefon:
    'M6 3h3l2 5-2.2 1.4a12 12 0 0 0 5.8 5.8L16 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3Z',
  obalka: 'M3 6h18v12H3zM3 6l9 7 9-7',
  sipka: 'M4 12h15M13 6l6 6-6 6',
  hodiny: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.5 2',
  cena: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM15 9.5c-.5-1.2-1.7-2-3-2-1.7 0-3 1-3 2.3 0 3 6 1.4 6 4.4 0 1.3-1.3 2.3-3 2.3-1.3 0-2.5-.8-3-2M12 6v12',
} as const;

export type IconName = keyof typeof paths;

type IconProps = {
  name: IconName;
  className?: string;
  /** Popisek pro čtečku. Bez něj je ikona dekorativní a skrytá. */
  label?: string;
};

export function Icon({ name, className, label }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn('size-6 shrink-0', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      strokeLinejoin="miter"
      xmlns="http://www.w3.org/2000/svg"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <path d={paths[name]} />
    </svg>
  );
}
