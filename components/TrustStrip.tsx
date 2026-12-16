'use client';

import { motion, useReducedMotion } from 'framer-motion';

const items = [
  '500+ women coached',
  'Ten years in practice',
  '98% success rate',
  'One to one, and in circles',
  'Toronto and online',
  'Faith-conscious, never hustle',
];

export default function TrustStrip() {
  const reduce = useReducedMotion();
  const row = [...items, ...items];

  return (
    <section
      className="overflow-hidden py-4"
      aria-label="At a glance"
      style={{ borderBlock: '1px solid var(--hairline)', backgroundColor: 'rgba(236,217,210,0.35)' }}
    >
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 font-lato text-xs uppercase tracking-[0.18em]"
            style={{ color: 'var(--ink-soft)' }}
          >
            {item}
            <span aria-hidden="true" style={{ color: 'var(--highlight-color)' }}>✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
