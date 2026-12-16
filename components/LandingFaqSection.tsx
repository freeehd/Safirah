'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How do I know where to start?',
    a: 'If you feel stuck or unsure which offer fits best, start with the free Alignment Quiz or book a 1:1 Clarity Consultation. We will look at where you are and map the right next step together.',
  },
  {
    q: 'Are sessions online or in person?',
    a: '1:1 coaching and The Becoming 6-week program run online via Zoom so you can join from anywhere. Bloom & Belong circles and local workshops are hosted in person in Toronto.',
  },
  {
    q: 'Do I need to have my business or goals fully figured out first?',
    a: 'Not at all. Most women arrive with a swirl of ideas or quiet burnout, and leave their first session with clarity on what actually matters right now.',
  },
  {
    q: 'How is your coaching faith-aligned?',
    a: 'Your values, tawakkul, and personal boundaries are respected as the foundation — never an afterthought. Strategy is built around a peaceful, sustainable life.',
  },
];

export default function LandingFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-12 md:py-16">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F5C9D6] bg-[#FFF4F7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E4357]">
            Questions Women Ask First
          </span>
          <h2 className="mt-3 font-playfair text-3xl sm:text-4xl font-bold leading-tight text-[#2F2724]">
            Before you book
          </h2>
          <p className="mt-2 font-lato text-sm sm:text-base text-[#5E524E]">
            Clear answers to the things most women wonder before their first conversation.
          </p>

          <div className="mt-6 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'border-[#F2B8C7] bg-[#FFFCFD] shadow-[0_10px_28px_-14px_rgba(145,82,102,0.18)]'
                      : 'border-[#F3E2E7] bg-white/95 hover:border-[#F2B8C7] hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-playfair text-lg font-bold leading-snug text-[#2F2724]">
                      {item.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-[#D97892] text-white'
                          : 'bg-[#FDEBF0] text-[#9E4960]'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-0">
                      <p className="font-lato text-sm sm:text-[15px] leading-relaxed text-[#524844]">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white p-2.5 shadow-[0_18px_40px_-22px_rgba(74,59,54,0.25)]">
          <div className="relative aspect-[4/3] lg:aspect-[4/4.3] w-full overflow-hidden rounded-[1.25rem]">
            <Image
              src="/assets/hirah-smile-shrug.jpeg"
              alt="Hirah Safi smiling warmly"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
