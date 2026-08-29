'use client';

import { useEffect, useRef } from 'react';

/**
 * Ukazatel postupu čtení na detailu článku a realizace.
 *
 * Šířku mění přímo transform na elementu, ne stav Reactu — jinak by se
 * při každém pixelu scrollu překresloval celý strom. Při `prefers-reduced-motion`
 * se ukazatel vůbec nezobrazí; není nositelem informace, jen orientace.
 */
export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.hidden = false;

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      el.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      hidden
      aria-hidden="true"
      data-print="hide"
      className="bg-accent fixed inset-x-0 top-0 z-50 h-0.5 origin-left"
      style={{ transform: 'scaleX(0)' }}
    />
  );
}
