'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  HeartHandshake,
  MapPin,
  Monitor,
  Star,
  Users,
  Video,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Featured events carousel.
 *
 * One slide today (the 8-Week Inner Reset); push another object into EVENTS and
 * the arrows, dots and counter appear by themselves. Photograph in a narrow
 * slice, the pitch beside it, the four facts as a small bento, and the controls
 * sitting in the card's own footer.
 */
type Fact = { icon: React.ElementType; label: string; detail: string };

type FeaturedEvent = {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  tagline: string;
  description: string;
  facts: Fact[];
  meta: { icon: React.ElementType; text: string }[];
  image: string;
  href: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  badge: string;
  accent: string;
  wash: string;
};

const EVENTS: FeaturedEvent[] = [
  {
    id: 'inner-reset',
    eyebrow: '8-Week Group Intensive · Women 25+',
    title: 'The 8-Week',
    highlight: 'Inner Reset',
    tagline: 'From survival to self-mastery.',
    description:
      'Eight guided weeks of honest inner work on the one subconscious belief underneath all that effort — so change finally sticks without forcing it.',
    facts: [
      { icon: Video, label: '8 modules', detail: 'At your pace' },
      { icon: BookOpen, label: '8 workbooks', detail: 'Deep questions' },
      { icon: Users, label: '8 live calls', detail: 'Weekly cohort' },
      { icon: HeartHandshake, label: '2 private 1:1s', detail: 'Weeks 1 & 8' },
    ],
    meta: [
      { icon: CalendarDays, text: 'Now enrolling' },
      { icon: Monitor, text: 'Online · Zoom' },
      { icon: Clock, text: '8 weeks' },
    ],
    image: '/assets/hirah-laptop.jpeg',
    href: '/events/inner-reset',
    secondaryHref: '/events/inner-reset#roadmap',
    secondaryLabel: 'See all eight weeks',
    badge: 'Now enrolling',
    accent: '#725853',
    wash: 'linear-gradient(135deg, #FBE8E2 0%, #E8C5B8 100%)',
  },
];

export default function FeaturedCarousel() {
  const reduce = Boolean(useReducedMotion());
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const dragStart = useRef<number | null>(null);
  const count = EVENTS.length;
  const many = count > 1;

  const goTo = useCallback(
    (next: number) => {
      if (count < 2) return;
      setDirection(next > index ? 1 : -1);
      setIndex(((next % count) + count) % count);
    },
    [count, index]
  );

  useEffect(() => {
    if (index > count - 1) setIndex(0);
  }, [count, index]);

  const event = EVENTS[index];

  return (
    <section className="px-5 py-12 sm:px-8 md:py-16">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-5 flex items-end justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E6CFD6] bg-white/85 px-3.5 py-1.5 font-lato text-[10px] font-bold uppercase tracking-[0.22em] text-[#8E4357]">
            <Star className="h-3 w-3 fill-[#B24C67] text-[#B24C67]" />
            Featured events
          </div>
          {many && (
            <p className="font-playfair text-[13px] italic tabular-nums text-[#8A6A62]">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </p>
          )}
        </div>

        {/* Card */}
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label={`Featured event ${index + 1} of ${count}: ${event.title} ${event.highlight}`}
          tabIndex={many ? 0 : -1}
          onKeyDown={(e) => {
            if (!many) return;
            if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
            if (e.key === 'Home') { e.preventDefault(); goTo(0); }
            if (e.key === 'End') { e.preventDefault(); goTo(count - 1); }
          }}
          onPointerDown={(e) => { dragStart.current = e.clientX; }}
          onPointerUp={(e) => {
            if (dragStart.current === null || !many) return;
            const delta = e.clientX - dragStart.current;
            dragStart.current = null;
            if (Math.abs(delta) > 60) goTo(index + (delta < 0 ? 1 : -1));
          }}
          className="overflow-hidden rounded-[2rem] border bg-white/90 shadow-lg backdrop-blur transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B24C67] focus-visible:ring-offset-2"
          style={{ borderColor: 'rgba(232,180,168,0.28)', backgroundColor: 'rgba(255,255,255,0.9)' }}
        >
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.article
              key={event.id}
              custom={direction}
              initial={reduce ? false : { opacity: 0, x: direction * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: direction * -28 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="grid md:grid-cols-5"
            >
              {/* Photograph */}
              <div
                className="relative overflow-hidden md:col-span-2"
                style={{ minHeight: 340, backgroundImage: event.wash }}
              >
                <Image
                  src={event.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover object-center"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-lato text-[10px] font-bold uppercase tracking-[0.14em] text-[#8E4357] shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#B24C67]" />
                  {event.badge}
                </span>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-x-4 gap-y-1.5">
                  {event.meta.map(({ icon: Icon, text }) => (
                    <span
                      key={text}
                      className="inline-flex items-center gap-1.5 font-lato text-[11px] font-semibold text-white/95"
                    >
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                      {text}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pitch + facts */}
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-px w-6 bg-[#C98DA0]" />
                    <p className="font-lato text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8E4357]">
                      {event.eyebrow}
                    </p>
                  </div>

                  <h2 className="mt-3 text-balance font-playfair text-[30px] font-bold leading-[1.05] tracking-[-0.02em] text-[#2A1D1A] sm:text-[36px]">
                    {event.title}{' '}
                    <span className="italic text-[#B24C67]">{event.highlight}</span>
                  </h2>

                  <p className="mt-2 font-playfair text-[16px] italic text-[#8A6A62] sm:text-[17px]">
                    {event.tagline}
                  </p>

                  <p className="mt-3 max-w-[50ch] font-lato text-[13.5px] leading-[1.68] text-[#574946] sm:text-[14px]">
                    {event.description}
                  </p>
                </div>

                {/* Facts */}
                <ul className="grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[#F1E7E1] pt-5 sm:grid-cols-4">
                  {event.facts.map(({ icon: Icon, label, detail }) => (
                    <li key={label}>
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 text-[#B24C67]"
                        strokeWidth={1.8}
                      />
                      <p className="mt-2 font-lato text-[12.5px] font-bold leading-tight text-[#2A1D1A]">
                        {label}
                      </p>
                      <p className="mt-0.5 font-lato text-[11.5px] leading-tight text-[#7A6A62]">
                        {detail}
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Footer: action + controls */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F1E7E1] pt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={event.href}
                      className="group inline-flex items-center gap-2.5 rounded-full py-2.5 pl-5 pr-2 font-lato text-[13px] font-bold text-white transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B24C67] focus-visible:ring-offset-2"
                      style={{ backgroundColor: '#2A1D1A' }}
                    >
                      Explore the programme
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>

                    {event.secondaryHref && event.secondaryLabel && (
                      <Link
                        href={event.secondaryHref}
                        className="border-b border-[#2A1D1A]/25 pb-0.5 font-lato text-[13px] font-semibold text-[#2A1D1A] transition-colors hover:border-[#B24C67] hover:text-[#B24C67]"
                      >
                        {event.secondaryLabel}
                      </Link>
                    )}
                  </div>

                  {many && (
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured events">
                        {EVENTS.map((ev, i) => (
                          <button
                            key={ev.id}
                            type="button"
                            role="tab"
                            aria-selected={i === index}
                            aria-label={`Show ${ev.title} ${ev.highlight}`}
                            onClick={() => goTo(i)}
                            style={{ backgroundColor: i === index ? '#2A1D1A' : '#D9C7BE' }}
                            className={`h-1.5 rounded-full transition-all ${
                              i === index ? 'w-6' : 'w-1.5 hover:opacity-80'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          aria-label="Previous featured event"
                          onClick={() => goTo(index - 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6D8D1] bg-white text-[#5A4740] transition-colors hover:border-[#B24C67] hover:text-[#B24C67]"
                        >
                          <ArrowRight className="h-4 w-4 rotate-180" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next featured event"
                          onClick={() => goTo(index + 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6D8D1] bg-white text-[#5A4740] transition-colors hover:border-[#B24C67] hover:text-[#B24C67]"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
