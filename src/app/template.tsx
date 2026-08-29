import type { ReactNode } from 'react';

/**
 * Přechod mezi stránkami. `template.tsx` se při navigaci remountuje, takže
 * stačí vstupní CSS animace — žádný stav ani JavaScript. Obsah je přitom
 * viditelný od prvního bajtu HTML, protože animace startuje z `opacity: 0`
 * jen jako klíčový snímek, ne jako výchozí styl prvku.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
