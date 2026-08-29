'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Odpočet čísla při vstupu do výřezu.
 *
 * Cílová hodnota je v DOM od začátku (pro čtečky i pro případ, že se skript
 * nenačte); animuje se jen vizuální dvojník. Při `prefers-reduced-motion`
 * se číslo rovnou nastaví.
 */
export function CountUp({
  value,
  duration = 1.4,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / (duration * 1000), 1);
        // easeOutCubic — rychlý nástup, klidný dojezd
        setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        setShown(0);
        run();
      },
      { rootMargin: '0px 0px -12% 0px' },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  const label = value.toLocaleString('cs-CZ');

  return (
    <span ref={ref} className={className}>
      {shown === null ? (
        label
      ) : (
        <>
          <span aria-hidden="true">{shown.toLocaleString('cs-CZ')}</span>
          <span className="sr-only">{label}</span>
        </>
      )}
    </span>
  );
}
