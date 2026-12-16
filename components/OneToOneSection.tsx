import Link from 'next/link';
import { Check } from 'lucide-react';

const included = [
  'Pin-point the real problem we actually solve',
  'Resources and a seven-day micro-plan, in writing',
  'Faith-conscious guidance, without the hustle',
  'Online, or in person in Toronto',
];

export default function OneToOneSection() {
  return (
    <section className="tf-section" id="one-to-one" aria-labelledby="one-to-one-h">
      <div className="tf-container">
        <div className="grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/hirah-laptop.jpeg"
              alt="Hirah Safi working with a client at a laptop"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <span className="tf-eyebrow">Work with Hirah</span>
            <h2 id="one-to-one-h" className="tf-h2">
              A clarity session, one to one
            </h2>
            <p className="tf-sub">
              One hour on the block that will not move. You leave with a seven-day micro-plan,
              written down before the call ends.
            </p>

            <ul className="m-0 mt-6 flex list-none flex-col gap-2.5 p-0 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--highlight-color)' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
                style={{ backgroundColor: 'var(--cta-color)', color: 'var(--cta-text-color)' }}
              >
                Book a consultation
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/events/inner-reset"
                className="inline-flex items-center py-1.5 font-lato text-sm font-semibold underline underline-offset-4"
                style={{ color: 'var(--ink-soft)' }}
              >
                See the six-week programme
              </Link>
            </div>

            <p className="m-0 mt-5 font-lato text-xs" style={{ color: 'var(--ink-soft)', opacity: 0.85 }}>
              500+ women coached over ten years · 98% success rate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
