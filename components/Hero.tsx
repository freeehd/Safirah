'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Home hero — the home page's own language: bright blush ground, rose accents,
 * cream card surfaces. Structure is deliberate rather than decorative: one
 * statement, one action, the portrait in an architectural arch, a ruled stat
 * row. No sparkles, no pill-on-pill, no brush strokes.
 */
const Hero = () => {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      className="relative -mt-24 overflow-hidden pb-4 pt-20 sm:pb-14 sm:pt-28 md:pb-20"
      style={{
        background:
          'radial-gradient(circle at 8% 12%, rgba(253, 226, 234, 0.9), transparent 46%), radial-gradient(circle at 92% 8%, rgba(250, 210, 225, 0.75), transparent 44%), radial-gradient(circle at 70% 95%, rgba(255, 240, 233, 0.9), transparent 40%), #FCFBF9',
      }}
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-5 px-5 sm:gap-10 sm:gap-10 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* ── Statement ─────────────────────────────────────────── */}
        <div className="order-2 lg:order-1">
          <motion.p
            {...rise(0)}
            className="flex items-center gap-3 font-lato text-[11px] font-bold uppercase tracking-[0.2em] text-[#A85A70]"
          >
            <span aria-hidden="true" className="h-px w-9 bg-[#D97892]" />
            Faith-aligned coaching · Toronto &amp; online
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 text-balance font-playfair text-[clamp(1.8rem,5vw,3.7rem)] font-bold leading-[1.04] tracking-[-0.02em] text-[#2F2724]"
          >
            New mind. New life.{' '}
            <span className="text-[#B2546D] italic">
              Become the woman you always wanted to be.
            </span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-4 max-w-[46ch] sm:mt-5 font-lato text-[16.5px] leading-[1.75] text-[#524844] sm:text-[17.5px]"
          >
            I&apos;m <strong className="font-bold text-[#2F2724]">Hirah Safi</strong>, a mindset and
            NLP coach. I work with women who are tired of feeling stuck in the same thoughts, the same
            fears, the same old story about who they are. Together, we find the belief that&apos;s
            holding you back and change it — so you can feel clear, worthy and aligned again.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C86D85] px-7 py-3 font-lato text-[15.5px] font-bold text-white shadow sm:py-3.5-[0_14px_30px_-14px_rgba(200,109,133,0.9)] transition-all hover:-translate-y-0.5 hover:bg-[#B45A72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D85] focus-visible:ring-offset-2"
            >
              Book a consultation
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </Link>

            <Link
              href="/about"
              className="border-b border-[#2F2724]/25 pb-1 font-lato text-[15.5px] font-semibold text-[#2F2724] transition-colors hover:border-[#B2546D] hover:text-[#B2546D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D85] focus-visible:ring-offset-2"
            >
              My story
            </Link>
          </motion.div>

          <motion.dl
            {...rise(0.32)}
            className="mt-5 grid max-w-lg grid-cols-3 pt-0 sm:mt-9 gap-6 border-t border-[#EBCFD8] pt-4 sm:pt-6"
          >
            {[
              ['500+', 'Women coached'],
              ['8+', 'Years in practice'],
              ['Toronto', '& online'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-1.5 font-lato text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#7A6A66]">
                  {label}
                </dt>
                <dd className="font-playfair text-[22px] font-bold leading-none text-[#2F2724] sm:text-[26px]">
                  {value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* ── Portrait ──────────────────────────────────────────── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2"
        >
          <div className="relative mx-auto w-full max-w-[170px] sm:max-w-[400px] lg:ml-auto lg:mr-0">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-md border border-[#F2C6D2] bg-white/40"
            />
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-md border border-white bg-[#FDF2F5] shadow-[0_30px_60px_-30px_rgba(178,84,109,0.45)]">
              <img
                src="/assets/1.webp"
                alt="Hirah Safi, faith-aligned life and success coach"
                className="aspect-[4/5] w-full object-cover object-top"
                loading="eager"
              />
            </div>
          </div>

          <p className="mt-5 flex items-center justify-center gap-2 font-lato text-[12.5px] text-[#6B5B57]">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#C86D85]" />
            <span className="font-semibold uppercase tracking-[0.14em] text-[#B2546D]">
              Hirah Safi
            </span>
            <span aria-hidden="true" className="text-[#C9AEB5]">·</span>
            <span>Life &amp; Success Coach, Toronto</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
