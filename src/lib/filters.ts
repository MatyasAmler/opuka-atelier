import type { MonumentType, Project, Technology } from '@/content/projects';

export type ProjectFilter = {
  type: MonumentType | null;
  technology: Technology | null;
  year: number | null;
};

export const EMPTY_FILTER: ProjectFilter = { type: null, technology: null, year: null };

/** Filtr je čistá funkce nad polem — testovatelná bez Reactu i bez DOM. */
export function filterProjects(projects: Project[], filter: ProjectFilter): Project[] {
  return projects.filter((p) => {
    if (filter.type && p.monumentType !== filter.type) return false;
    if (filter.technology && !p.technologies.includes(filter.technology)) return false;
    if (filter.year && p.year !== filter.year) return false;
    return true;
  });
}

export function isFilterActive(filter: ProjectFilter): boolean {
  return filter.type !== null || filter.technology !== null || filter.year !== null;
}

export type Page<T> = {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
  hasPrev: boolean;
  hasNext: boolean;
};

/**
 * Stránkování. Číslo stránky se vždy ořízne do platného rozsahu,
 * takže `?strana=99` nebo `?strana=abc` skončí na poslední, resp. první stránce
 * místo prázdného seznamu.
 */
export function paginate<T>(items: T[], page: number, perPage: number): Page<T> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const current = Math.min(Math.max(Number.isFinite(page) ? Math.trunc(page) : 1, 1), totalPages);
  const start = (current - 1) * perPage;

  return {
    items: items.slice(start, start + perPage),
    page: current,
    totalPages,
    totalItems,
    hasPrev: current > 1,
    hasNext: current < totalPages,
  };
}

/** Bezpečné načtení čísla stránky z query parametru. */
export function parsePage(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const parsed = Number.parseInt(raw ?? '1', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

/**
 * Sestaví query string pro odkaz na stránkování / filtr.
 * Prázdné hodnoty se do URL nepíšou — čisté adresy jsou součást SEO zadání.
 */
export function buildQuery(params: Record<string, string | number | null | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue;
    search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}
