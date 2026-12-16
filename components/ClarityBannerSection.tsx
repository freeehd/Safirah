'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function ClarityBannerSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-14 pt-4">
      <div className="overflow-hidden rounded-3xl bg-white border border-[#F3E2E7] shadow-[0_14px_36px_-20px_rgba(145,82,102,0.22)]">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="p-6 sm:p-8 lg:p-10">
            <span className="inline-flex items-center rounded-full border border-[#F5C9D6] bg-[#FFF4F7] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E4357]">
              Ready when you are
            </span>
            <h2 className="mt-3 font-playfair text-2xl sm:text-3xl font-bold leading-tight text-[#2F2724]">
              Book your clarity session and take the next step with calm.
            </h2>
            <p className="mt-2.5 max-w-lg font-lato text-sm sm:text-base leading-relaxed text-[#524844]">
              Bring the one goal or crossroads you have been carrying. You will leave with a grounded plan you can actually follow.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-[#C86D85] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#B45A72]"
              >
                Book a 1:1 Consultation →
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center rounded-full border border-[#F2C6D2] bg-[#FFF8FA] px-5 py-3 text-sm font-semibold text-[#3A322F] transition-colors hover:border-[#C86D85]"
              >
                Explore Events
              </Link>
            </div>
          </div>

          <div className="relative h-56 sm:h-64 md:h-full md:min-h-[260px] w-full overflow-hidden">
            <Image
              src="/assets/bloom-event-6.jpeg"
              alt="Women connecting at a Safirah Coaching gathering"
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
