'use server';

import { headers } from 'next/headers';

import { rateLimit, validateInquiry } from '@/lib/validation';
import type { InquiryResult } from '@/lib/validation';
import { site } from '@/content/site';

/**
 * Zpracování poptávky.
 *
 * Ochrana proti spamu má tři vrstvy: honeypot, časová past a rate limit na IP.
 * Validace běží znovu na serveru — klientská je jen pro rychlou zpětnou vazbu.
 *
 * Doručení: pokud je nastavená proměnná `INQUIRY_WEBHOOK_URL`, poptávka se
 * odešle tam (Make, Zapier, vlastní endpoint nebo e-mailová brána).
 * Bez ní se poptávka pouze zaloguje — před spuštěním webu je proměnnou
 * nutné nastavit, viz HANDOVER.md § Formulář.
 */
export async function submitInquiry(
  _prev: InquiryResult | null,
  formData: FormData,
): Promise<InquiryResult> {
  const raw = Object.fromEntries(formData.entries());

  const validation = validateInquiry(raw);
  if (!validation.ok) return validation;

  const headerList = await headers();
  const ip =
    headerList.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    headerList.get('x-real-ip') ??
    'neznama';

  if (!rateLimit(`inquiry:${ip}`).allowed) {
    return {
      ok: false,
      formError: `Z této adresy přišlo v krátké době příliš mnoho poptávek. Zkuste to za chvíli, nebo nám zavolejte na ${site.contact.phone}.`,
    };
  }

  const payload = {
    receivedAt: new Date().toISOString(),
    name: String(raw.name ?? ''),
    email: String(raw.email ?? ''),
    phone: String(raw.phone ?? ''),
    organisation: String(raw.organisation ?? ''),
    objectType: String(raw.objectType ?? ''),
    protection: String(raw.protection ?? ''),
    stage: String(raw.stage ?? ''),
    budget: String(raw.budget ?? ''),
    location: String(raw.location ?? ''),
    message: String(raw.message ?? ''),
  };

  const webhook = process.env.INQUIRY_WEBHOOK_URL;

  if (!webhook) {
    console.warn(
      '[poptávka] INQUIRY_WEBHOOK_URL není nastavená — poptávka se nikam neodeslala.',
      { from: payload.email, objectType: payload.objectType },
    );
    return { ok: true };
  }

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) throw new Error(`Webhook odpověděl ${response.status}`);
    return { ok: true };
  } catch (error) {
    console.error('[poptávka] Odeslání selhalo:', error);
    return {
      ok: false,
      formError: `Poptávku se nepodařilo odeslat. Napište nám prosím přímo na ${site.contact.inquiryEmail} nebo zavolejte na ${site.contact.phone}.`,
    };
  }
}
