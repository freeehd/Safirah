'use client';

import Image from 'next/image';

const steps = [
  {
    step: '01',
    title: 'Name the real block',
    description:
      'We cut through surface overwhelm to pinpoint the exact mindset or structural pattern keeping you stuck.',
    image: '/assets/hirah-comfort-zone.jpeg',
    alt: 'Hirah Safi smiling warmly during a coaching conversation',
  },
  {
    step: '02',
    title: 'Align faith & strategy',
    description:
      'Pair NLP-informed mindset shifts with a realistic weekly rhythm that honours your energy, values, and Deen.',
    image: '/assets/bloom-event-3.jpeg',
    alt: 'Women collaborating at a Safirah workshop table',
  },
  {
    step: '03',
    title: 'Follow through with support',
    description:
      'Leave with concrete next moves and steady accountability so momentum holds even when life gets busy.',
    image: '/assets/hirah-city-profile.jpeg',
    alt: 'Hirah Safi in Toronto',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10 md:py-14">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center rounded-full border border-[#F5C9D6] bg-[#FFF4F7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E4357]">
          The Process
        </span>
        <h2 className="mt-2.5 font-playfair text-3xl sm:text-4xl font-bold leading-tight text-[#2F2724]">
          How coaching goes, in three steps
        </h2>
        <p className="mt-2 font-lato text-sm sm:text-base text-[#5E524E]">
          Whether you join for a single clarity session or a 6-week transformation, the arc stays simple.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {steps.map((item) => (
          <article
            key={item.step}
            className="flex flex-col overflow-hidden rounded-3xl bg-white/95 border border-[#F3E2E7] shadow-[0_10px_30px_-18px_rgba(145,82,102,0.2)]"
          >
            <div className="p-5 sm:p-6 flex-1">
              <span className="inline-flex items-center justify-center rounded-full bg-[#FDEBF0] px-3 py-1 text-xs font-bold tracking-wider text-[#8E4357]">
                Step {item.step}
              </span>
              <h3 className="mt-3 font-playfair text-xl font-bold leading-snug text-[#2F2724]">
                {item.title}
              </h3>
              <p className="mt-2 font-lato text-sm leading-relaxed text-[#524844]">
                {item.description}
              </p>
            </div>
            <div className="relative mx-4 mb-4 aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
