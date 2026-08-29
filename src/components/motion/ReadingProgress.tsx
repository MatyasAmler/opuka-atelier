'use client';

import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';

/** Ukazatel postupu čtení. Jen na detailu článku a realizace. */
export function ReadingProgress() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      data-print="hide"
      className="bg-accent fixed inset-x-0 top-0 z-50 h-0.5 origin-left"
      style={{ scaleX }}
    />
  );
}
