import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';

const t = getDictionary(defaultLocale);

/**
 * Skip link. Je vždy v DOM a v pořadí fokusu první — zviditelní se
 * až při fokusu, nikoli přes `display: none`, které by ho vyřadilo úplně.
 */
export function SkipLink() {
  return (
    <a
      href="#obsah"
      data-print="hide"
      className="bg-accent text-accent-ink label-meta focus:left-s4 focus:top-s4 focus:px-s4 focus:py-s3 sr-only focus:not-sr-only focus:fixed focus:z-[60]"
    >
      {t.nav.skipToContent}
    </a>
  );
}
