const steps = [
  {
    n: '1',
    title: 'Name the real problem',
    text: 'The first hour is not a pep talk. We find the one thing underneath the noise, and say it plainly.',
    img: '/assets/bloom-event-5.jpeg',
    alt: 'Hirah writing with a group at a workshop table',
  },
  {
    n: '2',
    title: 'Build a week that holds',
    text: 'A plan sized to your actual week: three moves, in writing, with the date each one is done.',
    img: '/assets/hirah-notebook.jpeg',
    alt: 'A notebook and pen on the table at the start of a session',
  },
  {
    n: '3',
    title: 'Keep it when it gets hard',
    text: 'We meet again at the point your plan usually breaks, so the change survives the week it is tested.',
    img: '/assets/bloom-event-3.jpeg',
    alt: 'Hirah in conversation at a table, mid-session',
  },
];

export default function StepsSection() {
  return (
    <section className="tf-section" id="steps" aria-labelledby="steps-h">
      <div className="tf-container">
        <span className="tf-eyebrow">How coaching goes</span>
        <h2 id="steps-h" className="tf-h2">
          Three steps, whether you come for an hour or six weeks
        </h2>
        <p className="tf-sub">
          One arc, every time: the problem named, a week built around it, and a second meeting at the point it usually slips.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <article key={s.n} className="tf-card flex flex-col overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span
                  className="font-playfair text-sm font-bold"
                  style={{ color: 'var(--highlight-color)' }}
                >
                  Step {s.n}
                </span>
                <h3 className="mt-1 font-playfair text-xl leading-tight" style={{ color: 'var(--ink)' }}>
                  {s.title}
                </h3>
                <p className="m-0 mt-2 font-lato text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                  {s.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
