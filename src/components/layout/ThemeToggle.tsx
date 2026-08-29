'use client';

import { useEffect, useState } from 'react';

import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';

const t = getDictionary(defaultLocale);
const STORAGE_KEY = 'opuka-theme';

type Theme = 'light' | 'dark';

/**
 * Přepínač motivu. Zdrojem pravdy je atribut `data-theme` na <html>,
 * který nastavuje inline skript v layoutu ještě před prvním paintem —
 * proto tu nikdy nebliká špatná barva.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === 'dark' ? 'dark' : 'light');
  }, []);

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Soukromý režim — volba prostě nepřežije zavření panelu.
    }
    setTheme(next);
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      data-print="hide"
      aria-label={isDark ? t.theme.toLight : t.theme.toDark}
      title={isDark ? t.theme.toLight : t.theme.toDark}
      className={`border-rule hover:border-accent hover:text-accent flex size-9 items-center justify-center border transition-colors duration-[--d-fast] ${className ?? ''}`}
    >
      {/* Slunce a měsíc jako řez kamenem: plný a poloviční kotouč. */}
      <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
        <circle
          cx="10"
          cy="10"
          r="5.5"
          stroke="currentColor"
          strokeWidth="1.25"
          className="transition-opacity duration-[--d-base]"
        />
        {theme === null ? null : isDark ? (
          <path d="M10 4.5v11a5.5 5.5 0 0 0 0-11Z" fill="currentColor" />
        ) : (
          <path
            d="M10 1.5v2M10 16.5v2M18.5 10h-2M3.5 10h-2M16 4l-1.4 1.4M5.4 14.6 4 16M16 16l-1.4-1.4M5.4 5.4 4 4"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="square"
          />
        )}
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
