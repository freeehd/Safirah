'use client';

import Image from 'next/image';

const moments = [
  {
    src: '/assets/hirah-notebook.jpeg',
    alt: 'Notebook and pen prepared for a 1:1 coaching session',
    label: '1:1 Clarity Sessions',
    caption: 'Quiet, focused conversations that turn mental clutter into a clear plan.',
  },
  {
    src: '/assets/bloom-event-2.jpeg',
    alt: 'Women gathered in a circle at a Bloom & Belong event',
    label: 'Community Circles',
    caption: 'Warm, in-person gatherings in Toronto where sisterhood meets growth.',
  },
  {
    src: '/assets/bloom-event-5.jpeg',
    alt: 'Hirah guiding a workshop group',
    label: 'Guided Workshops',
    caption: 'Practical mindset tools and faith-aligned frameworks you can use immediately.',
  },
];

export default function CommunityMomentsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10 md:py-14">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#F5C9D6] bg-[#FFF4F7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E4357]">
            Inside the Room
          </span>
          <h2 className="mt-2.5 font-playfair text-3xl sm:text-4xl font-bold leading-tight text-[#2F2724]">
            What a session &amp; circle looks like
          </h2>
        </div>
        <p className="max-w-md font-lato text-sm sm:text-base text-[#5E524E]">
          No performative hustle — just honest conversation, practical structure, and warm community.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {moments.map((m) => (
          <figure
            key={m.label}
            className="group overflow-hidden rounded-3xl bg-white/95 border border-[#F3E2E7] shadow-[0_10px_30px_-18px_rgba(145,82,102,0.2)] transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={m.src}
                alt={m.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <figcaption className="p-5">
              <div
                className="font-playfair text-lg font-bold"
                style={{ color: 'var(--text-color, #57534E)' }}
              >
                {m.label}
              </div>
              <p
                className="mt-1 font-lato text-sm leading-relaxed opacity-85"
                style={{ color: 'var(--text-color, #57534E)' }}
              >
                {m.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
