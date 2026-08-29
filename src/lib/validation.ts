import { z } from 'zod';

/**
 * Struktura poptávky je zároveň filtrem. Otázky na typ objektu, stupeň ochrany
 * a fázi přípravy odfiltrují dotazy mimo profil ateliéru (cíl C2 v BRIEF.md)
 * a zároveň dají přípraváři podklad pro první odhad.
 */

export const OBJECT_TYPES = [
  'Kostel, kaple nebo jiná sakrální stavba',
  'Zámek, hrad nebo historický palác',
  'Měšťanský dům nebo objekt v památkové zóně',
  'Socha, sousoší, sloup nebo náhrobek',
  'Ohradní zeď, opevnění nebo režné zdivo',
  'Jiné',
] as const;

export const PROTECTION_LEVELS = [
  'Národní kulturní památka',
  'Kulturní památka',
  'Objekt v památkové rezervaci nebo zóně',
  'Bez památkové ochrany',
  'Nevím',
] as const;

export const PREPARATION_STAGES = [
  'Zatím jen zvažuji, co s objektem',
  'Mám závazné stanovisko památkářů',
  'Mám hotový projekt',
  'Probíhá zadávací řízení',
  'Stavba už běží',
] as const;

export const BUDGET_BANDS = [
  'Do 500 tis. Kč',
  '500 tis. – 1 mil. Kč',
  '1–5 mil. Kč',
  '5–10 mil. Kč',
  'Nad 10 mil. Kč',
  'Nevím, potřebuji odhad',
] as const;

/** Minimální doba, po kterou musí být formulář otevřený (ms). Bot ji nevyčká. */
export const MIN_FILL_MS = 3_000;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, 'Napište prosím své jméno.').max(120, 'Jméno je příliš dlouhé.'),
  email: z
    .string()
    .trim()
    .min(1, 'Bez e-mailu se vám nemáme jak ozvat.')
    .email('Zkontrolujte prosím tvar e-mailu.')
    .max(180),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine((v) => v === '' || /^[+\d][\d\s()-]{7,}$/.test(v), 'Telefon vypadá neúplně.')
    .optional()
    .default(''),
  organisation: z.string().trim().max(160).optional().default(''),

  objectType: z.enum(OBJECT_TYPES, { errorMap: () => ({ message: 'Vyberte typ objektu.' }) }),
  protection: z.enum(PROTECTION_LEVELS, {
    errorMap: () => ({ message: 'Vyberte stupeň ochrany, nebo zvolte „Nevím".' }),
  }),
  stage: z.enum(PREPARATION_STAGES, {
    errorMap: () => ({ message: 'Vyberte, v jaké fázi jste.' }),
  }),
  // Nevyplněný select posílá prázdný řetězec, ne `undefined` —
  // bez převodu by nepovinné pole shodilo celý formulář.
  budget: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.enum(BUDGET_BANDS).optional(),
  ),
  location: z.string().trim().max(160).optional().default(''),

  message: z
    .string()
    .trim()
    .min(20, 'Napište prosím alespoň pár vět o objektu — ať víme, o čem mluvíme.')
    .max(4000, 'Zpráva je delší než 4 000 znaků.'),

  // FormData nese zaškrtnutý checkbox jako řetězec, ne jako boolean —
  // proto se hodnota nejdřív převede a teprve pak porovnává.
  consent: z.preprocess(
    (value) => value === true || value === 'true' || value === 'on' || value === '1',
    z.literal(true, {
      errorMap: () => ({ message: 'Bez souhlasu se zpracováním nemůžeme poptávku přijmout.' }),
    }),
  ),

  /**
   * Honeypot — skryté pole, které člověk nevidí a nevyplní.
   * Schéma ho záměrně nevaliduje: kdyby vracelo chybu u tohoto pole,
   * prozradilo by botovi, které pole nechat prázdné. Kontrola je níž,
   * s neutrální hláškou.
   */
  website: z.string().optional().default(''),
  /** Časová past — timestamp otevření formuláře. */
  startedAt: z.coerce.number().int().nonnegative(),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;

export type FieldErrors = Partial<Record<keyof Inquiry, string>>;

export type InquiryResult =
  { ok: true } | { ok: false; formError?: string; fieldErrors?: FieldErrors };

/**
 * Vyhodnotí poptávku včetně antispamových pravidel.
 * Oddělené od server action, aby se dalo testovat bez Next.js runtime.
 */
export function validateInquiry(raw: unknown, now = Date.now()): InquiryResult {
  const parsed = inquirySchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !(key in fieldErrors)) {
        fieldErrors[key as keyof Inquiry] = issue.message;
      }
    }
    return { ok: false, fieldErrors, formError: 'Zkontrolujte prosím zvýrazněná pole.' };
  }

  // Honeypot vyplněn → bot. Odpovídáme neutrálně, ať se nedá ladit.
  if (parsed.data.website.length > 0) {
    return { ok: false, formError: 'Odeslání se nepovedlo. Zkuste to prosím znovu.' };
  }

  // Formulář odeslaný dřív než za 3 sekundy člověk nevyplní.
  if (now - parsed.data.startedAt < MIN_FILL_MS) {
    return { ok: false, formError: 'Odeslání se nepovedlo. Zkuste to prosím znovu.' };
  }

  return { ok: true };
}

/** Jednoduchý in-memory rate limit na IP. Pro provoz ateliéru dostačuje. */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()) {
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }

  if (bucket.count >= limit) return { allowed: false, remaining: 0 };

  bucket.count += 1;
  return { allowed: true, remaining: limit - bucket.count };
}

/** Jen pro testy — vyprázdní stav mezi případy. */
export function resetRateLimit(): void {
  buckets.clear();
}
