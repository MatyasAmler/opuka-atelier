import { beforeEach, describe, expect, it } from 'vitest';

import { MIN_FILL_MS, rateLimit, resetRateLimit, validateInquiry } from '@/lib/validation';

const NOW = 1_800_000_000_000;

function validInquiry(overrides: Record<string, unknown> = {}) {
  return {
    name: 'Jan Uhlíř',
    email: 'uhlir@farnostkh.cz',
    phone: '+420 602 118 774',
    organisation: 'Farnost Kutná Hora',
    objectType: 'Kostel, kaple nebo jiná sakrální stavba',
    protection: 'Národní kulturní památka',
    stage: 'Mám závazné stanovisko památkářů',
    budget: '5–10 mil. Kč',
    location: 'Kutná Hora',
    message: 'Portál severního vstupu se drolí, poslední oprava byla v roce 1984 cementem.',
    consent: 'true',
    website: '',
    startedAt: String(NOW - 30_000),
    ...overrides,
  };
}

describe('validateInquiry', () => {
  it('přijme kompletní poptávku', () => {
    expect(validateInquiry(validInquiry(), NOW)).toEqual({ ok: true });
  });

  it('odmítne chybějící jméno s konkrétní hláškou u pole', () => {
    const result = validateInquiry(validInquiry({ name: '' }), NOW);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors?.name).toBeTruthy();
  });

  it('odmítne neplatný e-mail', () => {
    const result = validateInquiry(validInquiry({ email: 'tohle-neni-mail' }), NOW);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors?.email).toBeTruthy();
  });

  it('odmítne příliš krátkou zprávu', () => {
    const result = validateInquiry(validInquiry({ message: 'ahoj' }), NOW);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors?.message).toBeTruthy();
  });

  it('odmítne poptávku bez souhlasu se zpracováním', () => {
    const result = validateInquiry(validInquiry({ consent: undefined }), NOW);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors?.consent).toBeTruthy();
  });

  it('odmítne neznámý typ objektu, i kdyby přišel mimo formulář', () => {
    const result = validateInquiry(validInquiry({ objectType: 'Bazén' }), NOW);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors?.objectType).toBeTruthy();
  });

  it('přijme poptávku bez nepovinného telefonu', () => {
    expect(validateInquiry(validInquiry({ phone: '' }), NOW)).toEqual({ ok: true });
  });

  it('přijme nevyplněný select rozpočtu, který přijde jako prázdný řetězec', () => {
    expect(validateInquiry(validInquiry({ budget: '' }), NOW)).toEqual({ ok: true });
  });

  it('přijme souhlas i v podobě, v jaké ho posílá HTML formulář', () => {
    expect(validateInquiry(validInquiry({ consent: 'on' }), NOW)).toEqual({ ok: true });
    expect(validateInquiry(validInquiry({ consent: 'true' }), NOW)).toEqual({ ok: true });
  });

  it('odmítne zjevně neúplný telefon', () => {
    const result = validateInquiry(validInquiry({ phone: '12' }), NOW);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors?.phone).toBeTruthy();
  });

  describe('ochrana proti spamu', () => {
    it('odmítne vyplněný honeypot, aniž by prozradila proč', () => {
      const result = validateInquiry(validInquiry({ website: 'https://spam.example' }), NOW);
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.fieldErrors).toBeUndefined();
        expect(result.formError).not.toMatch(/honeypot|spam|bot/i);
      }
    });

    it('odmítne odeslání rychlejší, než stihne člověk', () => {
      const result = validateInquiry(
        validInquiry({ startedAt: String(NOW - (MIN_FILL_MS - 500)) }),
        NOW,
      );
      expect(result.ok).toBe(false);
    });

    it('přijme odeslání těsně za hranicí časové pasti', () => {
      const result = validateInquiry(
        validInquiry({ startedAt: String(NOW - (MIN_FILL_MS + 1)) }),
        NOW,
      );
      expect(result.ok).toBe(true);
    });
  });
});

describe('rateLimit', () => {
  beforeEach(() => resetRateLimit());

  it('pustí prvních pět pokusů a šestý zablokuje', () => {
    for (let i = 0; i < 5; i++) {
      expect(rateLimit('1.2.3.4', 5, 600_000, NOW).allowed).toBe(true);
    }
    expect(rateLimit('1.2.3.4', 5, 600_000, NOW).allowed).toBe(false);
  });

  it('počítá adresy odděleně', () => {
    for (let i = 0; i < 5; i++) rateLimit('1.2.3.4', 5, 600_000, NOW);
    expect(rateLimit('9.9.9.9', 5, 600_000, NOW).allowed).toBe(true);
  });

  it('po uplynutí okna povolí znovu', () => {
    for (let i = 0; i < 5; i++) rateLimit('1.2.3.4', 5, 600_000, NOW);
    expect(rateLimit('1.2.3.4', 5, 600_000, NOW + 600_001).allowed).toBe(true);
  });
});
