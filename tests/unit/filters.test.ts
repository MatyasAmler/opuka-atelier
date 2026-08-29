import { describe, expect, it } from 'vitest';

import {
  EMPTY_FILTER,
  buildQuery,
  filterProjects,
  isFilterActive,
  paginate,
  parsePage,
} from '@/lib/filters';
import { projects } from '@/content/projects';

describe('filterProjects', () => {
  it('bez filtru vrátí vše', () => {
    expect(filterProjects(projects, EMPTY_FILTER)).toHaveLength(projects.length);
  });

  it('filtruje podle typu památky', () => {
    const result = filterProjects(projects, { ...EMPTY_FILTER, type: 'sakralni' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.monumentType === 'sakralni')).toBe(true);
  });

  it('filtruje podle technologie, i když jich má akce víc', () => {
    const result = filterProjects(projects, { ...EMPTY_FILTER, technology: 'stuk' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.technologies.includes('stuk'))).toBe(true);
  });

  it('kombinuje kritéria konjunktivně', () => {
    const result = filterProjects(projects, {
      type: 'sakralni',
      technology: 'kamen',
      year: null,
    });
    expect(
      result.every((p) => p.monumentType === 'sakralni' && p.technologies.includes('kamen')),
    ).toBe(true);
  });

  it('vrátí prázdné pole pro kombinaci, která neexistuje', () => {
    const result = filterProjects(projects, {
      type: 'verejny-prostor',
      technology: 'stuk',
      year: 2021,
    });
    expect(result).toHaveLength(0);
  });
});

describe('isFilterActive', () => {
  it('pozná prázdný a naplněný filtr', () => {
    expect(isFilterActive(EMPTY_FILTER)).toBe(false);
    expect(isFilterActive({ ...EMPTY_FILTER, year: 2024 })).toBe(true);
  });
});

describe('paginate', () => {
  const items = Array.from({ length: 13 }, (_, i) => i + 1);

  it('rozdělí položky na stránky', () => {
    const page = paginate(items, 1, 6);
    expect(page.items).toEqual([1, 2, 3, 4, 5, 6]);
    expect(page.totalPages).toBe(3);
    expect(page.hasPrev).toBe(false);
    expect(page.hasNext).toBe(true);
  });

  it('vrátí poslední, neúplnou stránku', () => {
    const page = paginate(items, 3, 6);
    expect(page.items).toEqual([13]);
    expect(page.hasNext).toBe(false);
    expect(page.hasPrev).toBe(true);
  });

  it('ořízne příliš velké číslo stránky místo prázdného výsledku', () => {
    expect(paginate(items, 99, 6).page).toBe(3);
  });

  it('ořízne nulu i zápor na první stránku', () => {
    expect(paginate(items, 0, 6).page).toBe(1);
    expect(paginate(items, -4, 6).page).toBe(1);
  });

  it('u prázdného seznamu hlásí jednu stránku', () => {
    const page = paginate([], 1, 6);
    expect(page.totalPages).toBe(1);
    expect(page.items).toHaveLength(0);
    expect(page.hasNext).toBe(false);
  });
});

describe('parsePage', () => {
  it('načte platné číslo', () => {
    expect(parsePage('4')).toBe(4);
  });

  it('nesmysl převede na první stránku', () => {
    expect(parsePage('abc')).toBe(1);
    expect(parsePage(undefined)).toBe(1);
    expect(parsePage('-2')).toBe(1);
  });

  it('z pole vezme první hodnotu', () => {
    expect(parsePage(['3', '7'])).toBe(3);
  });
});

describe('buildQuery', () => {
  it('vynechá prázdné hodnoty', () => {
    expect(buildQuery({ typ: 'sakralni', rok: null, strana: undefined })).toBe('?typ=sakralni');
  });

  it('u prázdného vstupu vrátí prázdný řetězec', () => {
    expect(buildQuery({ typ: null })).toBe('');
  });

  it('zakóduje diakritiku', () => {
    expect(buildQuery({ rubrika: 'Z dílny' })).toBe('?rubrika=Z+d%C3%ADlny');
  });
});
