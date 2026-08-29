import Link from 'next/link';

import { Icon } from '@/components/brand/Icon';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';
import { buildQuery } from '@/lib/filters';
import type { Page } from '@/lib/filters';
import { cn } from '@/lib/utils';

const t = getDictionary(defaultLocale);

/* --------------------------------------------------------- Breadcrumbs --- */

export function Breadcrumbs({
  items,
  className,
}: {
  items: { name: string; href: string }[];
  className?: string;
}) {
  return (
    <nav aria-label={t.nav.breadcrumb} className={cn('label-meta', className)} data-print="hide">
      <ol className="gap-x-s2 gap-y-s1 flex flex-wrap items-center">
        <li>
          <Link href="/" className="link-rule">
            {t.nav.home}
          </Link>
        </li>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.href} className="gap-x-s2 flex items-center">
              <span aria-hidden="true" className="text-rule-strong">
                /
              </span>
              {last ? (
                <span aria-current="page" className="text-ink">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="link-rule">
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------------------------------------------------------- Pagination --- */

/**
 * Stránkování odkazy, ne tlačítky — funguje bez JS, dá se otevřít
 * v novém panelu a je indexovatelné. Filtr se přenáší v query.
 */
export function Pagination<T>({
  page,
  basePath,
  query = {},
  className,
}: {
  page: Page<T>;
  basePath: string;
  query?: Record<string, string | number | null | undefined>;
  className?: string;
}) {
  if (page.totalPages <= 1) return null;

  const href = (n: number) => `${basePath}${buildQuery({ ...query, strana: n === 1 ? null : n })}`;
  const numbers = pageWindow(page.page, page.totalPages);

  return (
    <nav aria-label={t.pagination.label} className={cn('', className)} data-print="hide">
      <ul className="border-rule gap-s4 pt-s4 flex items-center justify-between border-t">
        <li>
          {page.hasPrev ? (
            <Link
              href={href(page.page - 1)}
              rel="prev"
              className="label-meta link-rule gap-s2 inline-flex items-center"
            >
              <Icon name="sipka" className="size-4 rotate-180" />
              {t.pagination.prev}
            </Link>
          ) : (
            <span className="label-meta text-faint/60 gap-s2 inline-flex items-center">
              <Icon name="sipka" className="size-4 rotate-180" />
              {t.pagination.prev}
            </span>
          )}
        </li>

        <li>
          <ol className="gap-s1 flex items-center">
            {numbers.map((n, i) =>
              n === null ? (
                <li key={`gap-${i}`} className="label-meta text-faint px-s1">
                  …
                </li>
              ) : (
                <li key={n}>
                  <Link
                    href={href(n)}
                    aria-current={n === page.page ? 'page' : undefined}
                    aria-label={`${t.pagination.goTo} ${n}`}
                    className={cn(
                      'label-meta flex size-9 items-center justify-center border transition-colors duration-[--d-fast]',
                      n === page.page
                        ? 'border-accent text-accent'
                        : 'hover:border-rule-strong hover:text-ink border-transparent',
                    )}
                  >
                    {n}
                  </Link>
                </li>
              ),
            )}
          </ol>
        </li>

        <li>
          {page.hasNext ? (
            <Link
              href={href(page.page + 1)}
              rel="next"
              className="label-meta link-rule gap-s2 inline-flex items-center"
            >
              {t.pagination.next}
              <Icon name="sipka" className="size-4" />
            </Link>
          ) : (
            <span className="label-meta text-faint/60 gap-s2 inline-flex items-center">
              {t.pagination.next}
              <Icon name="sipka" className="size-4" />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}

/** Okno čísel stránek: vždy první, poslední, aktuální a sousedy. */
function pageWindow(current: number, total: number): (number | null)[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = new Set<number>([1, total, current, current - 1, current + 1]);
  const sorted = [...pages].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);

  const out: (number | null)[] = [];
  let prev = 0;
  for (const n of sorted) {
    if (prev && n - prev > 1) out.push(null);
    out.push(n);
    prev = n;
  }
  return out;
}
