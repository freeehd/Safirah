import Link from 'next/link';

export default function CloseBand() {
  return (
    <section className="tf-section" aria-labelledby="close-h">
      <div className="tf-container">
        <div className="tf-card overflow-hidden">
          <div className="grid md:h-[400px] md:grid-cols-[1.05fr_0.95fr] md:items-stretch">
            <div className="flex flex-col justify-center p-7 sm:p-9">
              <span className="tf-eyebrow">One honest hour</span>
              <h2 id="close-h" className="tf-h2" style={{ marginTop: '0.75rem' }}>
                A clarity session leaves you with a plan for the week
              </h2>
              <p className="tf-sub">
                One hour, one urgent block, and three moves written down before you leave.
              </p>
              <div className="mt-6">
                <Link
                  href="#book"
                  className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: 'var(--cta-color)', color: 'var(--cta-text-color)' }}
                >
                  Book a session
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="relative min-h-[200px] w-full overflow-hidden md:h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/bloom-event-4.jpeg"
                alt="Hirah talking with a group at a Bloom and Belong evening"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
