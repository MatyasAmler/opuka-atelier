'use client';

import { useEffect, useRef } from 'react';
import type { ElementType, ReactNode } from 'react';

/**
 * Odkrytí obsahu při scrollu.
 *
 * Tři zásady, které určily implementaci:
 *
 * 1. **Obsah se nikdy neschovává na serveru.** Server pošle prvek viditelný;
 *    do stavu „pending" ho převede až skript v prohlížeči. Když se skript
 *    nenačte, stránka je celá čitelná — animace je ozdoba, ne podmínka.
 * 2. **Co je při načtení ve výřezu, se neanimuje.** Jinak by prvek bliknul
 *    z viditelného do skrytého a zpátky.
 * 3. **Samotný přechod dělá CSS**, ne JavaScript. Odsud i respektování
 *    `prefers-reduced-motion` — kontrolujeme ho ještě před schováním prvku.
 */

/** Práh, pod kterým prvek považujeme za „už viděný" a neanimujeme ho. */
const IN_VIEW_RATIO = 0.92;

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useRevealRef<T extends HTMLElement>(stagger?: number) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const targets = stagger ? [...el.children].filter(isElement) : [el];
    const visible = el.getBoundingClientRect().top < window.innerHeight * IN_VIEW_RATIO;
    if (visible) return;

    targets.forEach((target, index) => {
      target.dataset.reveal = 'pending';
      if (stagger) target.style.setProperty('--reveal-delay', `${index * stagger}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target;
          if (isElement(target)) target.dataset.reveal = 'shown';
          observer.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    // U staggeru sleduje pozorovatel kontejner a odkryje všechny potomky naráz;
    // rozestup pak dělá `--reveal-delay`.
    if (stagger) {
      const containerObserver = new IntersectionObserver(
        (entries) => {
          if (!entries[0]?.isIntersecting) return;
          targets.forEach((target) => (target.dataset.reveal = 'shown'));
          containerObserver.disconnect();
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      containerObserver.observe(el);
      return () => containerObserver.disconnect();
    }

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [stagger]);

  return ref;
}

function isElement(node: unknown): node is HTMLElement {
  return node instanceof HTMLElement;
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Posun zdola v remech. 0 = jen prolnutí. */
  y?: number;
  /** Zpoždění v milisekundách — pro ruční odstupňování sousedních bloků. */
  delay?: number;
  as?: ElementType;
};

export function Reveal({ children, className, y = 0.75, delay, as: Tag = 'div' }: RevealProps) {
  const ref = useRevealRef<HTMLDivElement>();

  // Vlastní CSS proměnné neprojdou typem CSSProperties, proto přes záznam.
  const style: Record<string, string> = {};
  if (y !== 0.75) style['--reveal-y'] = `${y}rem`;
  if (delay) style['--reveal-delay'] = `${delay}ms`;

  return (
    <Tag ref={ref} className={className} style={Object.keys(style).length ? style : undefined}>
      {children}
    </Tag>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Rozestup mezi potomky v milisekundách. */
  step?: number;
  as?: ElementType;
};

/**
 * Postupné odkrývání přímých potomků. Potomci nemusí být zvláštní komponenta —
 * stačí, že jsou to prvky; rozestup jim přidělí kontejner.
 */
export function Stagger({ children, className, step = 70, as: Tag = 'div' }: StaggerProps) {
  const ref = useRevealRef<HTMLDivElement>(step);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Vodorovná linka, která se při vstupu do výřezu dokreslí zleva doprava. */
export function DrawRule({ className }: { className?: string }) {
  const ref = useRevealRef<HTMLHRElement>();
  return <hr ref={ref} data-draw className={className} />;
}
