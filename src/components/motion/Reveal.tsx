'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Odkrytí obsahu při scrollu. Metafora je sejmutí krycí vrstvy —
 * obsah se odkrývá zdola, ne „vylétá".
 *
 * Při `prefers-reduced-motion` se prvek zobrazí okamžitě a bez posunu.
 * Nikdy nezůstane skrytý — animace jen doprovází, nezpřístupňuje.
 */

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Posun zdola v remech. 0 = jen prolnutí. */
  y?: number;
  as?: 'div' | 'section' | 'li' | 'article' | 'header' | 'figure';
};

export function Reveal({ children, className, delay = 0, y = 0.75, as = 'div' }: RevealProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  if (reduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: `${y}rem` }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.52, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Rozestup mezi potomky v sekundách. */
  step?: number;
  as?: 'div' | 'ul' | 'ol' | 'section';
};

/** Kontejner pro postupné odkrývání. Potomci musí být `StaggerItem`. */
export function Stagger({ children, className, step = 0.07, as = 'div' }: StaggerProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  if (reduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: step } } }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
}) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  if (reduced) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, y: '0.75rem' },
        shown: { opacity: 1, y: 0, transition: { duration: 0.52, ease: [0.22, 0.61, 0.36, 1] } },
      }}
    >
      {children}
    </Component>
  );
}

/** Vodorovná linka, která se při vstupu do výřezu dokreslí zleva doprava. */
export function DrawRule({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  if (reduced) return <hr className={className} />;

  return (
    <motion.hr
      className={className}
      style={{ transformOrigin: 'left center' }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
    />
  );
}
