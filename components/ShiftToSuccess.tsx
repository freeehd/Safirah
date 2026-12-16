'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import BrushStrokeHighlight from './BrushStrokeHighlight';
import { CheckCircle2 } from 'lucide-react';

const pastel = {
  accent: 'var(--highlight-color, #e8b4a8)',
  text: 'var(--text-color, #57534E)',
  subtle: 'var(--subtle-accent, #FCD5CE)',
};

const painPoints = [
  'Feeling stuck in the same place for too long',
  'Struggling with consistency or follow-through',
  'Comparing your timeline to everyone else',
  'Overcommitting and burning out before finishing',
  'Procrastination and scattered time management',
  'Wanting calm, faith-aligned structure in life & business',
];

export default function ShiftToSuccess() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    gsap.set(content, { autoAlpha: 0, y: 40 });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          gsap.to(content, { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out' });
          observer.unobserve(section);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl px-5 sm:px-8 py-10 md:py-14"
    >
      <div className="relative isolate">
        <div
          ref={contentRef}
          className="rounded-3xl ring-1 shadow-sm bg-white/80 backdrop-blur p-6 sm:p-8 lg:p-10"
          style={{ borderColor: 'rgba(232,180,168,0.28)' }}
        >
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <h2
                className="font-playfair text-3xl sm:text-4xl leading-tight tracking-tight"
                style={{ color: pastel.text }}
              >
                It’s time for your{' '}
                <span className="align-middle">
                  <BrushStrokeHighlight height="0.9em" waveWidthPercent={60} animationDuration="26s" blurred>
                    Shift to Success
                  </BrushStrokeHighlight>
                </span>
              </h2>

              <p
                className="font-lato text-base leading-relaxed opacity-90 mt-3 max-w-xl"
                style={{ color: pastel.text }}
              >
                Real growth starts by naming where you’re stuck. If any of these sound familiar, you’re in the right place:
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {painPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 mt-1 shrink-0" style={{ color: 'var(--highlight-color, #d29a89)' }} />
                    <span
                      className="font-lato text-sm sm:text-[15px] leading-snug"
                      style={{ color: pastel.text }}
                    >
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-[#C86D85] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#B45A72]"
                  aria-label="Book a 1:1 session with Hirah"
                >
                  Book a 1-to-1 Session →
                </a>
                <a
                  href="/quiz"
                  className="inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white"
                  style={{ borderColor: 'rgba(210,154,137,0.45)', color: pastel.text }}
                >
                  Take the Alignment Quiz
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] lg:aspect-[5/4] shadow-md">
              <img
                src="/assets/hirah-laptop.jpeg"
                alt="Hirah Safi working on a coaching plan with her laptop and notebook"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
