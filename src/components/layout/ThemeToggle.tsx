'use client';

import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';

const t = getDictionary(defaultLocale);
const STORAGE_KEY = 'opuka-theme';

/**
 * Přepínač motivu.
 *
 * Ikonu i přístupný název řídí CSS podle atributu `data-theme` na <html>,
 * který nastavuje inline skript ještě před prvním paintem. Komponenta proto
 * nedrží žádný stav — po hydrataci nic nepřeblikne a před ní není tlačítko
 * prázdné ani špatně pojmenované.
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Soukromý režim — volba prostě nepřežije zavření panelu.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      data-print="hide"
      className={`border-field hover:border-accent hover:text-accent flex size-9 items-center justify-center border transition-colors duration-[--d-fast] ${className ?? ''}`}
    >
      {/* Přístupný název tlačítka se mění se stavem, ne skriptem. */}
      <span className="sr-only dark:hidden">{t.theme.toDark}</span>
      <span className="sr-only hidden dark:inline">{t.theme.toLight}</span>

      {/* Slunce a měsíc jako řez kamenem: plný a poloviční kotouč. */}
      <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="5.5" stroke="currentColor" strokeWidth="1.25" />
        <path
          className="dark:hidden"
          d="M10 1.5v2M10 16.5v2M18.5 10h-2M3.5 10h-2M16 4l-1.4 1.4M5.4 14.6 4 16M16 16l-1.4-1.4M5.4 5.4 4 4"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
        />
        <path
          className="hidden dark:block"
          d="M10 4.5v11a5.5 5.5 0 0 0 0-11Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

/**
 * Skript, který běží před hydratací a nastaví motiv podle uložené volby
 * nebo systémové preference. Musí být inline a synchronní.
 */
export const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('${STORAGE_KEY}');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = stored === 'dark' || stored === 'light'
      ? stored
      : (prefersDark ? 'dark' : 'light');
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`.trim();
