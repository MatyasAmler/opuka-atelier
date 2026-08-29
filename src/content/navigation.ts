/**
 * Hlavní navigace. Záměrně mimo `SiteHeader.tsx` — ten je klientská komponenta
 * a export dat z klientského modulu se na serveru chová jako reference, ne pole.
 */
export const navItems = [
  { href: '/realizace', label: 'Realizace' },
  { href: '/sluzby', label: 'Služby' },
  { href: '/remeslo', label: 'Řemeslo' },
  { href: '/atelier', label: 'Ateliér' },
  { href: '/lide', label: 'Lidé' },
  { href: '/zurnal', label: 'Žurnál' },
  { href: '/kariera', label: 'Kariéra' },
] as const;
