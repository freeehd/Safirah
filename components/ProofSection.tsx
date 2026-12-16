const big = {
  quote:
    'Mashallah, I was able to find myself and gain clarity on exactly what I want. You are professional, supportive, and incredibly inspiring.',
  name: 'Rehab Marzouk Mahmoud',
  role: 'Clarity & Strategy Session',
};

const small = [
  {
    quote: 'In just a few sessions, Hirah has profoundly impacted the way I perceive the world.',
    name: 'Miss Ali',
    role: 'Coaching client',
  },
  {
    quote: 'Every time the Muslim Girl Club hosts an event, it is the highlight of my week.',
    name: 'Sister',
    role: 'Bloom & Belong circle',
  },
];

const stats = [
  { k: '500+', v: 'women coached' },
  { k: '10', v: 'years in practice' },
  { k: '98%', v: 'success rate' },
];

export default function ProofSection() {
  return (
    <section className="tf-section" id="proof" aria-labelledby="proof-h">
      <div className="tf-container">
        <span className="tf-eyebrow">Loved by our community</span>
        <h2 id="proof-h" className="tf-h2">
          Real stories, real growth
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-[1.35fr_0.65fr] md:items-start">
          <figure
            className="m-0 rounded-[1.25rem] p-7 sm:p-9"
            style={{ backgroundColor: 'rgba(255,255,255,0.75)', border: '1px solid var(--hairline)', boxShadow: 'var(--shadow-card)' }}
          >
            <blockquote
              className="m-0 font-playfair leading-snug"
              style={{ fontSize: 'clamp(1.15rem, 1.8vw, 1.6rem)', color: 'var(--ink)' }}
            >
              &ldquo;{big.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
              <span className="font-semibold" style={{ color: 'var(--ink)' }}>{big.name}</span>
              <span aria-hidden="true"> · </span>
              {big.role}
            </figcaption>
          </figure>

          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {stats.map((s) => (
              <li
                key={s.k}
                className="rounded-[1.25rem] px-6 py-4"
                style={{ backgroundColor: 'var(--subtle-accent)' }}
              >
                <span className="block font-playfair text-3xl font-bold leading-none" style={{ color: 'var(--ink)' }}>
                  {s.k}
                </span>
                <span className="mt-1 block font-lato text-xs uppercase tracking-[0.12em]" style={{ color: 'var(--ink-soft)' }}>
                  {s.v}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {small.map((s) => (
            <figure
              key={s.name}
              className="m-0 rounded-[1.25rem] p-6"
              style={{ border: '1px solid var(--hairline)', backgroundColor: 'rgba(255,255,255,0.55)' }}
            >
              <blockquote className="m-0 font-lato text-[15px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                &ldquo;{s.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 font-lato text-xs uppercase tracking-[0.12em]" style={{ color: 'var(--ink-soft)' }}>
                {s.name} · {s.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
