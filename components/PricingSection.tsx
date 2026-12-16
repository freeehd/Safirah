import Link from 'next/link';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Bloom & Belong',
    who: 'An evening, in a small circle',
    price: '$25',
    points: [
      'One evening in Toronto',
      'Flowers and everything to make with',
      'The mindset work, in the room',
      'Small circle, limited seats each date',
    ],
    cta: 'Book a seat',
    href: '/events/bloom-and-belong#register',
  },
  {
    name: 'Golden Purl Success Formula',
    who: 'Six weeks, online',
    price: '$475',
    points: [
      'Six weeks of mindset re-patterning',
      'Weekly milestones and accountability',
      'A roadmap in writing by week six',
      'NLP and gentle systems',
    ],
    cta: 'Join the next six weeks',
    href: '/events/inner-reset#apply',
  },
];

export default function PricingSection() {
  return (
    <section className="tf-section" id="prices" aria-labelledby="prices-h">
      <div className="tf-container">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="tf-eyebrow">Prices</span>
            <h2 id="prices-h" className="tf-h2">
              Two places to start
            </h2>
            <p className="tf-sub">
              Both in Canadian dollars. Every plan includes the notebook and the plan in writing.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
            style={{ borderColor: 'var(--hairline)', color: 'var(--ink-soft)' }}
          >
            Ask about a one-to-one session
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {plans.map((p) => (
            <article key={p.name} className="tf-card flex flex-col p-6">
              <h3 className="font-playfair text-xl leading-tight" style={{ color: 'var(--ink)' }}>
                {p.name}
              </h3>
              <p className="m-0 mt-1 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
                {p.who}
              </p>
              <p className="m-0 mt-3 font-playfair text-3xl font-bold" style={{ color: 'var(--ink)' }}>
                {p.price}
              </p>
              <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--highlight-color)' }} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <Link
                  href={p.href}
                  className="inline-flex w-full items-center justify-center rounded-full px-6 py-3 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--cta-color)', color: 'var(--cta-text-color)' }}
                >
                  {p.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
