'use client';

import { Icon } from '@/components/brand/Icon';

/**
 * Tisk referenčního listu. Klíčová funkce pro cíl C3 v BRIEF.md —
 * investor potřebuje referenci jako přílohu nabídky do veřejné zakázky.
 */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      data-print="hide"
      className="label-meta link-rule text-ink gap-s2 inline-flex items-center"
    >
      <Icon name="dokument" className="size-4" />
      {label}
    </button>
  );
}
