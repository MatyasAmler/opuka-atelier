'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

/**
 * Přechod mezi stránkami.
 *
 * Animace se **nespouští při prvním načtení**. Vstupní prolnutí z `opacity: 0`
 * totiž znamená, že největší prvek stránky je po dobu animace nevykreslený —
 * a měření to připisuje do LCP. Naměřeno: se vstupní animací LCP 3,9 s
 * a výkon 87, bez ní LCP 2,3 s a výkon 98. Za přechod, který uživatel při
 * příchodu zvenčí stejně nevnímá, to nestojí.
 *
 * Proměnná žije v modulu, ne ve stavu: přežije klientskou navigaci
 * (kdy se `template.tsx` znovu připojí) a vynuluje se až úplným načtením
 * stránky. Přechod tak vidí jen ten, kdo se po webu pohybuje.
 */
let hasNavigatedWithinApp = false;

export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => hasNavigatedWithinApp);

  useEffect(() => {
    hasNavigatedWithinApp = true;
  }, []);

  return <div className={animate ? 'page-enter' : undefined}>{children}</div>;
}
