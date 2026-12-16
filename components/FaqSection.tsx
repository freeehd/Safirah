const faqs = [
  {
    q: 'How do I start?',
    a: 'Book a session below, or write through the contact page. Hirah replies within two working days with a time and what to bring.',
  },
  {
    q: 'Where do sessions happen?',
    a: 'Online, or in person in Toronto. The circles meet in a room in the city, never on a screen.',
  },
  {
    q: 'Do I have to know what I want already?',
    a: 'No. Most women arrive with a feeling and leave the first hour with the problem written down.',
  },
];

export default function FaqSection() {
  return (
    <section className="tf-section" id="questions" aria-labelledby="questions-h">
      <div className="tf-container">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-start">
          <div>
            <span className="tf-eyebrow">Questions women ask first</span>
            <h2 id="questions-h" className="tf-h2">
              Before you book
            </h2>

            <div className="mt-6">
              {faqs.map((f, i) => (
                <div
                  key={f.q}
                  className="py-6"
                  style={{ borderTop: '1px solid var(--hairline)', borderBottom: i === faqs.length - 1 ? '1px solid var(--hairline)' : undefined }}
                >
                  <h3 className="font-playfair text-xl leading-snug" style={{ color: 'var(--ink)' }}>
                    {f.q}
                  </h3>
                  <p className="m-0 mt-2 max-w-[52ch] font-lato text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/bloom-event-2.jpeg"
              alt="A circle of women making bouquets together at a Bloom and Belong evening"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
