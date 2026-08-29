/**
 * i18n architektura. Web dnes běží pouze v češtině, ale všechny UI řetězce
 * jsou už teď v slovníku a nikde v komponentách nejsou natvrdo.
 *
 * Přechod na víc jazyků = přidat locale, přidat slovník, zabalit `app/`
 * do segmentu `[locale]` a doplnit middleware. Viz ADR-006.
 */

export const locales = ['cs'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'cs';

export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string; label: string }> = {
  cs: { htmlLang: 'cs', ogLocale: 'cs_CZ', label: 'Česky' },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
