'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import TiltedCard from './TiltedCard';
import CornerVine from './CornerVine';

const credentials = [
  'Life and success coach, in practice ten years',
  'NLP and gentle systems, applied to real weeks',
  'Faith-conscious: the plan fits your Deen, not around it',
  '500+ women coached, one to one and in circles',
];

export default function AboutSection() {
  const reduce = useReducedMotion();
  const [vine, setVine] = useState(0);

  return (
    <section className="relative tf-section overflow-hidden" id="about-hirah" aria-labelledby="about-h">
      <CornerVine playTrigger={vine} position="top-left" className="pointer-events-none absolute -left-6 top-0 opacity-70" />

      <div className="tf-container">
        <div className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <div className="relative">
            <TiltedCard
              imageSrc="/assets/hirah-city-profile.jpeg"
              altText="Hirah Safi in the city"
              captionText="Hirah Safi · Toronto"
              containerHeight="clamp(320px, 46vw, 480px)"
              containerWidth="100%"
              imageHeight="clamp(320px, 46vw, 480px)"
              imageWidth="100%"
              rotateAmplitude={10}
              scaleOnHover={1.04}
              showMobileWarning={false}
              showTooltip={false}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            onViewportEnter={() => setVine((v) => v + 1)}
          >
            <span className="tf-eyebrow">About Hirah</span>
            <h2 id="about-h" className="tf-h2">
              Ten years, one question: what is actually in the way?
            </h2>

            <p className="tf-sub">
              Hirah Safi is a life and success coach in Toronto. She works with ambitious Muslim women who are
              doing everything right and still feel stuck — the ones who have read the books, made the lists,
              and cannot work out why the week keeps winning.
            </p>
            <p className="m-0 mt-3 max-w-[38rem] font-lato text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
              Her work is not hustle in a nicer font. It is the unglamorous part: naming the real block, sizing
              the plan to the life you actually have, and staying long enough for the new pattern to hold.{' '}
              <em style={{ color: 'var(--ink)' }}>Tender where it needs to be, precise where it counts.</em>
            </p>

            <ul className="m-0 mt-6 grid list-none gap-2.5 p-0 font-lato text-sm sm:grid-cols-2" style={{ color: 'var(--ink-soft)' }}>
              {credentials.map((c) => (
                <li key={c} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: 'var(--highlight-color)' }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--cta-color)', color: 'var(--cta-text-color)' }}
              >
                Read her story
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center py-2 font-lato text-sm font-semibold underline underline-offset-4"
                style={{ color: 'var(--ink-soft)' }}
              >
                Work with her
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
