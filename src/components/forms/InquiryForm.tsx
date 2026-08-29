'use client';

import { useActionState, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';

import { submitInquiry } from '@/app/actions/inquiry';
import { Icon } from '@/components/brand/Icon';
import { T } from '@/components/ui/primitives';
import { site } from '@/content/site';
import {
  BUDGET_BANDS,
  OBJECT_TYPES,
  PREPARATION_STAGES,
  PROTECTION_LEVELS,
} from '@/lib/validation';
import type { FieldErrors, InquiryResult } from '@/lib/validation';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { defaultLocale } from '@/lib/i18n/config';
import { cn } from '@/lib/utils';

const t = getDictionary(defaultLocale);
const MESSAGE_MAX = 4000;

export function InquiryForm() {
  const [state, action, pending] = useActionState<InquiryResult | null, FormData>(
    submitInquiry,
    null,
  );
  const [startedAt, setStartedAt] = useState('0');
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Časová past se nastavuje až na klientovi — v HTML z serveru nesmí být,
  // jinak by ji cache zafixovala na čas buildu.
  useEffect(() => setStartedAt(String(Date.now())), []);

  // Po odeslání přesuneme fokus na výsledek, ať o něm ví i čtečka.
  useEffect(() => {
    if (!state) return;
    if (state.ok) successRef.current?.focus();
    else summaryRef.current?.focus();
  }, [state]);

  const errors: FieldErrors = (state && !state.ok && state.fieldErrors) || {};

  if (state?.ok) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="border-support bg-support-soft/40 px-s5 py-s6 border-l-2 focus:outline-none"
      >
        <p className="label-meta text-support">{t.form.successTitle}</p>
        <p className="heading-3 mt-s3">
          <T>Děkujeme. Poptávku máme.</T>
        </p>
        <p className="text-muted mt-s3 max-w-[52ch]">
          <T>{t.form.successBody}</T>
        </p>
        <p className="mt-s5">
          <a href={`tel:${site.contact.phoneHref}`} className="link-rule text-ink">
            {site.contact.phone}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="gap-s6 flex flex-col">
      {state && !state.ok && state.formError && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="border-danger bg-danger-soft/45 px-s4 py-s4 border-l-2 focus:outline-none"
        >
          <p className="label-meta text-danger">{t.form.errorTitle}</p>
          <p className="text-small mt-s2">
            <T>{state.formError}</T>
          </p>
        </div>
      )}

      {/* Honeypot: skryté pole, které vyplní jen robot. */}
      <div aria-hidden="true" className="absolute top-0 left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Nevyplňujte toto pole</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />

      <Fieldset legend="Kdo se ptá" n="01">
        <div className="gap-s4 grid sm:grid-cols-2">
          <Field label="Jméno a příjmení" name="name" required error={errors.name}>
            {(props) => <input {...props} type="text" autoComplete="name" />}
          </Field>
          <Field
            label="Organizace"
            name="organisation"
            hint="Obec, farnost, firma"
            error={errors.organisation}
          >
            {(props) => <input {...props} type="text" autoComplete="organization" />}
          </Field>
          <Field label="E-mail" name="email" required error={errors.email}>
            {(props) => <input {...props} type="email" autoComplete="email" inputMode="email" />}
          </Field>
          <Field
            label="Telefon"
            name="phone"
            hint="Ať vám můžeme rovnou zavolat"
            error={errors.phone}
          >
            {(props) => <input {...props} type="tel" autoComplete="tel" inputMode="tel" />}
          </Field>
        </div>
      </Fieldset>

      <Fieldset
        legend="O jaký objekt jde"
        n="02"
        note="Tyhle tři otázky nám ušetří první schůzku. Podle nich poznáme, jestli je to práce pro nás, a rovnou vám řekneme orientační rozsah."
      >
        <div className="gap-s4 grid sm:grid-cols-2">
          <Field label="Typ objektu" name="objectType" required error={errors.objectType}>
            {(props) => (
              <select {...props} defaultValue="">
                <option value="" disabled>
                  Vyberte…
                </option>
                {OBJECT_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Památková ochrana" name="protection" required error={errors.protection}>
            {(props) => (
              <select {...props} defaultValue="">
                <option value="" disabled>
                  Vyberte…
                </option>
                {PROTECTION_LEVELS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label="V jaké jste fázi" name="stage" required error={errors.stage}>
            {(props) => (
              <select {...props} defaultValue="">
                <option value="" disabled>
                  Vyberte…
                </option>
                {PREPARATION_STAGES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field
            label="Rozpočtová představa"
            name="budget"
            hint="Nepovinné, ale hodně pomůže"
            error={errors.budget}
          >
            {(props) => (
              <select {...props} defaultValue="">
                <option value="">Neuvádím</option>
                {BUDGET_BANDS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field
            label="Lokalita"
            name="location"
            hint="Obec nebo adresa objektu"
            error={errors.location}
            className="sm:col-span-2"
          >
            {(props) => <input {...props} type="text" autoComplete="address-level2" />}
          </Field>
        </div>
      </Fieldset>

      <Fieldset legend="Co potřebujete" n="03">
        <MessageField error={errors.message} />
      </Fieldset>

      <div className="border-rule pt-s5 border-t">
        <Field label="" name="consent" error={errors.consent} bare>
          {(props) => (
            <label className="gap-s3 text-small flex items-start">
              <input
                {...props}
                type="checkbox"
                value="true"
                className="border-rule-strong mt-1 size-4 shrink-0 border accent-[--c-accent]"
              />
              <span className="text-muted">
                Souhlasím se zpracováním uvedených údajů za účelem vyřízení poptávky. Údaje
                uchováváme 24 měsíců, nepředáváme je třetím stranám a kdykoli je můžete nechat
                smazat. Podrobnosti v{' '}
                <Link href="/ochrana-osobnich-udaju" className="text-accent underline">
                  ochraně osobních údajů
                </Link>
                .
              </span>
            </label>
          )}
        </Field>

        <div className="mt-s6 gap-s5 flex flex-wrap items-center">
          <button
            type="submit"
            disabled={pending}
            className="bg-accent text-accent-ink hover:bg-accent-hover gap-s2 px-s5 py-s3 inline-flex items-center font-medium transition-colors duration-[--d-fast] disabled:opacity-60"
          >
            {pending ? (
              <>
                <span
                  aria-hidden="true"
                  className="size-3.5 animate-spin rounded-full border border-current border-t-transparent motion-reduce:animate-none"
                />
                {t.form.sending}
              </>
            ) : (
              <>
                {t.form.submit}
                <Icon name="sipka" className="size-4" />
              </>
            )}
          </button>
          <p className="text-small text-faint max-w-[38ch]">
            <T>Ozveme se do dvou pracovních dnů. Nabídku posíláme písemně, ne po telefonu.</T>
          </p>
        </div>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------ Fieldset --- */

function Fieldset({
  legend,
  n,
  note,
  children,
}: {
  legend: string;
  n: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="grid-sheet border-rule pt-s5 border-t">
      <legend className="sr-only">{legend}</legend>
      <div className="col-legend" aria-hidden="true">
        <p className="label-meta gap-s2 flex items-baseline lg:block">
          <span className="text-accent">{n}</span>
          <span className="lg:mt-s1 lg:block">{legend}</span>
        </p>
        {note && <p className="text-micro text-faint mt-s3 hidden lg:block">{note}</p>}
      </div>
      <div className="col-main-wide">{children}</div>
    </fieldset>
  );
}

/* --------------------------------------------------------------- Field --- */

type FieldRenderProps = {
  id: string;
  name: string;
  'aria-invalid'?: true;
  'aria-describedby'?: string;
  required?: boolean;
  className?: string;
};

function Field({
  label,
  name,
  hint,
  error,
  required,
  bare,
  className,
  children,
}: {
  label: string;
  name: string;
  hint?: string;
  error?: string;
  required?: boolean;
  bare?: boolean;
  className?: string;
  children: (props: FieldRenderProps) => React.ReactNode;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  const controlClass = bare
    ? ''
    : cn(
        'border-rule hover:border-rule-strong focus-visible:border-accent w-full border bg-transparent px-s3 py-s2 text-small transition-colors duration-[--d-fast]',
        error && 'border-danger',
      );

  return (
    <div className={className}>
      {!bare && (
        <label htmlFor={id} className="label-meta gap-s2 flex items-baseline">
          {label}
          <span className="text-faint tracking-normal normal-case">
            {required ? '' : `(${t.form.optional})`}
          </span>
        </label>
      )}
      <div className={bare ? '' : 'mt-s2'}>
        {children({
          id,
          name,
          required,
          className: controlClass,
          ...(error ? { 'aria-invalid': true as const } : {}),
          ...(describedBy ? { 'aria-describedby': describedBy } : {}),
        })}
      </div>
      {hint && (
        <p id={hintId} className="text-micro text-faint mt-s1">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-micro text-danger mt-s1">
          {error}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------- Message --- */

function MessageField({ error }: { error?: string }) {
  const [length, setLength] = useState(0);

  return (
    <Field
      label="Popis objektu a toho, co řešíte"
      name="message"
      required
      error={error}
      hint="Stáří objektu, materiál, co je vidět za poruchy, co už se s ním dělalo. Klidně stručně."
    >
      {(props) => (
        <div>
          <textarea
            {...props}
            rows={7}
            maxLength={MESSAGE_MAX}
            onChange={(e) => setLength(e.target.value.length)}
            className={cn(props.className, 'scroll-thin resize-y')}
          />
          <p className="text-micro text-faint mt-s1 text-right" aria-hidden="true">
            {(MESSAGE_MAX - length).toLocaleString('cs-CZ')} {t.form.charactersLeft}
          </p>
        </div>
      )}
    </Field>
  );
}
