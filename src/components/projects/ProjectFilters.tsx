'use client';

import { useRef } from 'react';
import Link from 'next/link';

import { MONUMENT_TYPES, TECHNOLOGIES, projectYears } from '@/content/projects';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';
import type { ProjectFilter } from '@/lib/filters';

const t = getDictionary(defaultLocale);

/**
 * Filtr je obyčejný GET formulář. Funguje bez JavaScriptu, výsledek má
 * sdílitelnou URL a jde otevřít v novém panelu. JavaScript ho jen odesílá
 * automaticky při změně — proto je ruční tlačítko schované v <noscript>.
 */
export function ProjectFilters({
  value,
  resultCount,
  isActive,
}: {
  value: ProjectFilter;
  resultCount: number;
  isActive: boolean;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const submit = () => formRef.current?.requestSubmit();

  return (
    <form
      ref={formRef}
      action="/realizace"
      method="get"
      data-print="hide"
      className="border-rule border-y py-s4"
      aria-label={t.filters.title}
    >
      <div className="flex flex-col gap-s4 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid gap-s4 sm:grid-cols-3 lg:max-w-3xl lg:flex-1">
          <Select
            name="typ"
            label={t.filters.type}
            value={value.type ?? ''}
            onChange={submit}
            options={Object.entries(MONUMENT_TYPES).map(([key, label]) => ({ key, label }))}
          />
          <Select
            name="technologie"
            label={t.filters.technology}
            value={value.technology ?? ''}
            onChange={submit}
            options={Object.entries(TECHNOLOGIES).map(([key, label]) => ({ key, label }))}
          />
          <Select
            name="rok"
            label={t.filters.year}
            value={value.year ? String(value.year) : ''}
            onChange={submit}
            options={projectYears.map((year) => ({ key: String(year), label: String(year) }))}
          />
        </div>

        <div className="flex items-center gap-s4">
          <p className="label-meta" role="status" aria-live="polite">
            <span className="text-accent">{resultCount}</span>{' '}
            {resultCount === 1
              ? t.filters.resultsOne
              : resultCount >= 2 && resultCount <= 4
                ? t.filters.resultsFew
                : t.filters.resultsMany}
          </p>

          {isActive && (
            <Link href="/realizace" className="label-meta link-rule text-ink">
              {t.filters.reset}
            </Link>
          )}

          <noscript>
            <button
              type="submit"
              className="bg-accent text-accent-ink label-meta px-s3 py-s2"
            >
              Použít filtr
            </button>
          </noscript>
        </div>
      </div>
    </form>
  );
}

function Select({
  name,
  label,
  value,
  options,
  onChange,
}: {
  name: string;
  label: string;
  value: string;
  options: { key: string; label: string }[];
  onChange: () => void;
}) {
  const id = `filtr-${name}`;

  return (
    <div>
      <label htmlFor={id} className="label-meta block">
        {label}
      </label>
      <div className="relative mt-s2">
        <select
          id={id}
          name={name}
          defaultValue={value}
          onChange={onChange}
          className="border-rule hover:border-rule-strong focus-visible:border-accent text-small w-full appearance-none border bg-transparent py-s2 pl-s3 pr-s7 transition-colors duration-[--d-fast]"
        >
          <option value="">{t.filters.all}</option>
          {options.map((option) => (
            <option key={option.key} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className="text-faint pointer-events-none absolute right-s3 top-1/2 size-3 -translate-y-1/2"
        >
          <path d="M2 4.5 6 8.5 10 4.5" stroke="currentColor" strokeWidth="1.25" fill="none" />
        </svg>
      </div>
    </div>
  );
}
