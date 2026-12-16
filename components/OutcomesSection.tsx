'use client';

import { motion, useReducedMotion } from 'framer-motion';
import FlowerBloom from './FlowerBloom';

const outcomes = [
  {
    when: 'In the first hour',
    title: 'The real problem gets named',
    text: 'Not a pep talk. We find the one thing under the noise, write it down in your own words, and stop negotiating with it.',
    bloom: { petalStart: '#F7C9C0', petalEnd: '#9a5f5c', centerStart: '#FFE5A8', centerEnd: '#F4C95D' },
  },
  {
    when: 'By week two',
    title: 'Your week stops fighting you',
    text: 'Three moves sized to the week you actually have — work, family, prayer, rest. Written down, with a date each one lands.',
    bloom: { petalStart: '#CFE3D4', petalEnd: '#2A7F62', centerStart: '#FFF3C4', centerEnd: '#EFC75E' },
  },
  {
    when: 'By week six',
    title: 'The change holds without you',
    text: 'A roadmap you can open on a hard morning: what you decided, why, and the next step when the old pattern comes back.',
    bloom: { petalStart: '#F2D6C4', petalEnd: '#B4765F', centerStart: '#FFE9C9', centerEnd: '#E9B872' },
  },
];

export default function OutcomesSection() {
  const reduce = useReducedMotion();

  return (
    <section className="tf-section" id="outcomes" aria-labelledby="outcomes-h">
      <div className="tf-container">
        <span className="tf-eyebrow">What actually changes</span>
        <h2 id="outcomes-h" className="tf-h2">
          Three shifts, in the order they happen
        </h2>
        <p className="tf-sub">
          Coaching is not a mood. It is a sequence: the problem named, the week rebuilt, the new pattern held
          long enough to become yours.
        </p>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {outcomes.map((o, i) => (
            <motion.article
              key={o.title}
              initial={{ opacity: 0, y: reduce ? 0 : 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.12, ease: 'easeOut' }}
              className="relative flex flex-col rounded-[1.25rem] p-6"
              style={{
                border: '1px solid var(--hairline)',
                backgroundColor: 'rgba(255,255,255,0.75)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="pointer-events-none absolute -right-2 -top-3 opacity-90" aria-hidden="true">
                <FlowerBloom
                  playTrigger={1}
                  size={64}
                  petalStart={o.bloom.petalStart}
                  petalEnd={o.bloom.petalEnd}
                  centerStart={o.bloom.centerStart}
                  centerEnd={o.bloom.centerEnd}
                  glow={false}
                />
              </div>

              <p className="m-0 font-lato text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--highlight-color)' }}>
                {o.when}
              </p>
              <h3 className="mt-2 font-playfair text-xl leading-tight" style={{ color: 'var(--ink)' }}>
                {o.title}
              </h3>
              <p className="m-0 mt-2 font-lato text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                {o.text}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
