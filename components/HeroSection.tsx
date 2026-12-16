import Link from 'next/link';

const facts = [
  { k: '500+', v: 'women coached' },
  { k: '10 yrs', v: 'in practice' },
  { k: '98%', v: 'would recommend' },
];

export default function HeroSection() {
  return (
    <section className="relative isolate" aria-labelledby="hero-h">
      {/* phone: the photograph as its own band under the header */}
      <div className="relative aspect-[4/5] w-full overflow-hidden md:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/1.webp"
          alt="Hirah Safi, life and success coach, at her desk"
          className="h-full w-full object-cover object-[62%_28%]"
          fetchPriority="high"
        />
      </div>

      {/* desktop: the photograph fills the first screen, the words sit in a solid block on it */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/1.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 hidden h-full w-full object-cover object-[68%_30%] md:block"
        fetchPriority="high"
      />

      <div className="tf-container relative py-8 md:py-20">
        <div
          className="w-full rounded-[1.25rem] p-6 sm:p-8 md:max-w-[33rem] md:p-10"
          style={{ backgroundColor: 'var(--background-color)', boxShadow: 'var(--shadow-card)' }}
        >
          <span className="tf-eyebrow">From struggle to success</span>

          <h1
            id="hero-h"
            className="mt-4 font-playfair font-bold leading-[1.08]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', color: 'var(--ink)', letterSpacing: '-0.01em' }}
          >
            Life coaching for Muslim women, one to one
          </h1>

          <p className="m-0 mt-4 font-lato text-base leading-relaxed" style={{ color: 'var(--ink-soft)', maxWidth: '34ch' }}>
            Hirah Safi works with women who are doing everything right and still feel stuck.
            One hour, or six weeks, in Toronto and online.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--cta-color)', color: 'var(--cta-text-color)' }}
            >
              Book a session
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="#events"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
              style={{ borderColor: 'var(--hairline)', color: 'var(--ink-soft)' }}
            >
              See what&rsquo;s on
            </Link>
          </div>

          <dl className="m-0 mt-8 flex flex-wrap gap-x-8 gap-y-3" style={{ borderTop: '1px solid var(--hairline)', paddingTop: '1.1rem' }}>
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="sr-only">{f.v}</dt>
                <dd className="m-0">
                  <span className="font-playfair text-2xl font-bold" style={{ color: 'var(--ink)' }}>{f.k}</span>
                  <span className="ml-2 font-lato text-xs" style={{ color: 'var(--ink-soft)' }}>{f.v}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
