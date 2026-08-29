import { describe, expect, it } from 'vitest';

import { fixTypography, formatDate, plural, truncate } from '@/lib/typography';

const NBSP = ' ';

describe('fixTypography', () => {
  it('nahradí rovné uvozovky českými párovými', () => {
    expect(fixTypography('Řekl "ano" a odešel.')).toBe(`Řekl „ano“ a${NBSP}odešel.`);
  });

  it('doplní nezlomitelnou mezeru po jednopísmenné předložce', () => {
    expect(fixTypography('práce v dílně')).toBe(`práce v${NBSP}dílně`);
    expect(fixTypography('s cementem')).toBe(`s${NBSP}cementem`);
  });

  it('zvládne dvě jednopísmenné předložky za sebou', () => {
    expect(fixTypography('a v lese')).toBe(`a${NBSP}v${NBSP}lese`);
  });

  it('neupraví slovo, které jen začíná na samohlásku', () => {
    expect(fixTypography('ateliér a dílna')).toBe(`ateliér a${NBSP}dílna`);
  });

  it('sváže číslo s jednotkou', () => {
    expect(fixTypography('86 m² ploch')).toBe(`86${NBSP}m² ploch`);
    expect(fixTypography('41 mil. Kč')).toBe(`41${NBSP}mil. Kč`);
    expect(fixTypography('teplota 5 °C')).toBe(`teplota 5${NBSP}°C`);
  });

  it('sváže mezeru uvnitř číselné skupiny', () => {
    expect(fixTypography('1 240 m²')).toBe(`1${NBSP}240${NBSP}m²`);
  });

  it('nahradí spojovník mezi mezerami pomlčkou', () => {
    expect(fixTypography('duben - říjen')).toBe('duben – říjen');
  });

  it('nahradí spojovník v číselném rozsahu pomlčkou', () => {
    expect(fixTypography('3-8 týdnů')).toBe('3–8 týdnů');
  });

  it('sváže paragraf s číslem', () => {
    expect(fixTypography('podle § 14a zákona')).toBe(`podle §${NBSP}14a zákona`);
  });

  it('nezmění prázdný řetězec', () => {
    expect(fixTypography('')).toBe('');
  });

  it('je idempotentní — druhý průchod už nic nemění', () => {
    const once = fixTypography('Obnova v roce 2024 stála 5 mil. Kč.');
    expect(fixTypography(once)).toBe(once);
  });
});

describe('plural', () => {
  it('vybere správný tvar podle českých pravidel', () => {
    expect(plural(1, 'realizace', 'realizace', 'realizací')).toBe('realizace');
    expect(plural(3, 'realizace', 'realizace', 'realizací')).toBe('realizace');
    expect(plural(12, 'realizace', 'realizace', 'realizací')).toBe('realizací');
    expect(plural(0, 'realizace', 'realizace', 'realizací')).toBe('realizací');
  });
});

describe('truncate', () => {
  it('nechá krátký text beze změny', () => {
    expect(truncate('krátký text', 50)).toBe('krátký text');
  });

  it('ořízne na hranici slova a doplní výpustku', () => {
    const result = truncate('jedna dva tři čtyři pět šest', 15);
    expect(result.endsWith('…')).toBe(true);
    expect(result.length).toBeLessThanOrEqual(15);
    expect(result).not.toContain('čtyř…');
  });
});

describe('formatDate', () => {
  it('vysází datum česky bez posunu o den', () => {
    expect(formatDate('2026-06-18')).toBe('18. června 2026');
    expect(formatDate('2026-01-01')).toBe('1. ledna 2026');
  });
});
