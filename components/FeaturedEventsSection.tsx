'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const EVENT = {
  title: 'The 8-Week Inner Reset',
  tagline: 'From survival to self-mastery.',
  eyebrow: '8-Week Group Intensive · Women 25+',
  description:
    'Eight guided weeks of honest inner work on the one subconscious belief underneath all that effort—so change finally sticks without forcing it.',
  image: '/assets/hirah-laptop.jpeg',
  href: '/events/inner-reset',
  badge: 'Now enrolling',
  metaLeft: 'Live Cohort + Private 1:1s',
  metaRight: '',
};

const POINTS = [
  { icon: Video, count: '08', title: '8 recorded modules', detail: 'Your pace, yours to keep' },
  { icon: BookOpen, count: '08', title: '8 deep workbooks', detail: 'Guided NLP excavation' },
  { icon: Users, count: '08', title: '8 live group calls', detail: 'Weekly cohort coaching' },
  { icon: HeartHandshake, count: '02', title: '2 private 1:1s', detail: 'With Hirah, Weeks 1 & 8' },
];

export default function FeaturedEventsSection() {
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = Boolean(prefersReducedMotion);

  return (
    <section className="relative isolate overflow-hidden px-5 py-10 sm:px-8 md:py-16">
      {/* Subtle pearlescent & blush ambient lightwash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-6 -z-10 h-72 w-72 rounded-full bg-[#FADCE4]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-2 -z-10 h-80 w-80 rounded-full bg-[#FBE8E2]/60 blur-3xl"
      />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE_OUT_EXPO }}
          className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-7 sm:gap-4"
        >
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#E6CFD6] bg-white/85 px-3.5 py-1.5 font-lato text-[10px] font-bold uppercase tracking-[0.22em] text-[#8E4357] shadow-[0_4px_14px_-6px_rgba(142,67,87,0.25)] backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[#B24C67]" />
              Featured event
            </div>
            <h2 className="font-playfair text-[28px] font-bold leading-[1.1] tracking-[-0.015em] text-[#2A1D1A] sm:text-[36px]">
              New belief. New choices. {' '}
              <span className="font-normal italic text-[#B24C67]">New you.</span>
            </h2>
          </div>

          <Link
            href="/events"
            className="group/all inline-flex items-center gap-2.5 rounded-full border border-[#DFC7CE] bg-white/85 py-1.5 pl-4 pr-1.5 font-lato text-[13px] font-bold text-[#3D2C29] shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#B24C67]/50 hover:bg-white hover:text-[#8E4357]"
          >
            <span>View all events</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF0F2] text-[#8E4357] transition-all duration-300 group-hover/all:translate-x-0.5 group-hover/all:bg-[#B24C67] group-hover/all:text-white">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </motion.div>

        {/* Double-Bezel Editorial Showcase Band */}
        <motion.article
          initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE_OUT_EXPO }}
          className="group relative overflow-hidden rounded-[2rem] p-2.5 shadow-[0_28px_75px_-34px_rgba(64,38,44,0.38),0_4px_18px_-6px_rgba(64,38,44,0.08)] backdrop-blur-xl sm:p-3"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,253,252,0.95) 50%, rgba(250,240,242,0.92) 100%)',
            border: '1px solid #EAD6DC',
          }}
        >
          {/* Specular top pearl highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />

          <div className="grid grid-cols-1 items-stretch md:grid-cols-5">
            {/* 1. Framed Portrait Slice */}
            <div
              className="relative overflow-hidden rounded-[1.45rem] md:col-span-2"
              style={{ minHeight: 'clamp(196px, 44vw, 330px)', backgroundImage: 'linear-gradient(135deg, #FBE8E2 0%, #E8C5B8 100%)' }}
            >
              <Image
                src={EVENT.image}
                alt="Hirah Safi working with The 8-Week Inner Reset material"
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 42vw, 100vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
              />

              {/* Subtle cinematic bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#221517]/75 via-[#221517]/10 to-transparent"
              />

              {/* Live status pill */}
              <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-3 py-1 font-lato text-[10px] font-bold uppercase tracking-[0.16em] text-[#8E4357] shadow-sm backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B24C67] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#B24C67]" />
                </span>
                {EVENT.badge}
              </span>

              {/* Bottom frosted metadata bar */}
              <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-lg border border-white/20 px-3 py-1.5 text-white backdrop-blur-md sm:inset-x-3 sm:bottom-3 sm:rounded-xl sm:px-3.5 sm:py-2"
                style={{ backgroundColor: 'rgba(36,23,25,0.62)' }}>
                <span className="font-lato text-[11px] font-semibold tracking-wide text-white/95">
                  {EVENT.metaLeft}
                </span>
                <span className="font-playfair text-[12.5px] italic text-[#F8D4DF]">
                  {EVENT.metaRight}
                </span>
              </div>
            </div>

            {/* 2. Pitch + 2×2 Bento Deliverables */}
            <div className="grid grid-cols-1 items-center gap-5 px-4 py-5 sm:gap-6 sm:px-6 sm:py-6 md:col-span-3 md:grid-cols-2 md:gap-6 md:py-5 md:pl-6 md:pr-4">
              {/* Editorial Pitch */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-5 bg-[#C98DA0]" aria-hidden="true" />
                  <p className="font-lato text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#8E4357]">
                    {EVENT.eyebrow}
                  </p>
                </div>

                <h3 className="mt-2.5 text-balance font-playfair text-[24px] font-bold leading-[1.06] tracking-[-0.015em] text-[#2A1D1A] sm:text-[30px] xl:text-[32px]">
                  {EVENT.title}
                </h3>

                <p className="mt-1.5 font-playfair text-[15px] italic leading-snug text-[#B24C67] sm:text-[17px]">
                  {EVENT.tagline}
                </p>

                <p className="mt-3 hidden max-w-[44ch] font-lato text-[13.5px] leading-[1.68] text-[#574946] sm:block sm:text-[14px]">
                  {EVENT.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href={EVENT.href}
                    className="group/cta inline-flex w-full items-center justify-center gap-3 rounded-full py-3 pl-5 pr-2 font-lato text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 sm:w-auto sm:py-2.5"
                    style={{ backgroundColor: '#2A1D1A' }}
                  >
                    <span>Explore the programme</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:bg-white/25">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </div>
              </div>

              {/* 2×2 Tactile Deliverable Bento Grid */}
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-[#EFE1E5] pt-4 sm:gap-2.5 sm:gap-3 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                {POINTS.map(({ icon: Icon, count, title, detail }, index) => (
                  <motion.li
                    key={title}
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion ? 0 : 0.08 + index * 0.06,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="group/tile relative flex flex-col justify-between rounded-xl border border-[#EFE0E4] bg-white/90 p-2 sm:rounded-2xl sm:p-3 shadow-[0_10px_26px_-20px_rgba(74,45,52,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D7A7B6] hover:bg-white hover:shadow-[0_16px_32px_-18px_rgba(178,76,103,0.28)] sm:p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-[#F3DCE2] bg-[#FDF3F5] text-[#B24C67] sm:h-8 sm:w-8 sm:rounded-xl transition-colors duration-300 group-hover/tile:border-[#B24C67] group-hover/tile:bg-[#B24C67] group-hover/tile:text-white">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.9} />
                      </span>
                      <span
                        aria-hidden="true"
                        className="hidden font-playfair text-[17px] font-bold italic leading-none text-[#DAB8C2] sm:block transition-colors duration-300 group-hover/tile:text-[#B24C67]"
                      >
                        {count}
                      </span>
                    </div>

                    <div className="mt-2 sm:mt-3">
                      <span className="block font-lato text-[11.5px] font-bold leading-tight text-[#2A1D1A] sm:text-[13px] sm:leading-snug">
                        {title}
                      </span>
                      <span className="mt-0.5 hidden font-lato text-[11.5px] leading-snug text-[#73615D] sm:block">
                        {detail}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
