import type { CSSProperties } from 'react';
import Script from 'next/script';

/**
 * The landing page (/) — rebuilt on the taste-kit design system.
 *
 * The system's plain files live in public/taste (copied unchanged from the kit), so the page keeps
 * the kit's markup and classes exactly; the palette, the type and the dealt parts are written in
 * .taste-skill/build.json and at the top of <body> below.
 *
 * type: service
 * deal: hero photo · nav nav-split · close close-type · footer footer-columns · rhythm surface-pairs ·
 *       buttons arrow · mark: the client's own logo (public/assets/hf.svg)
 * moments: word-highlight (statement, #why), pinned-chapters (#how, two screens)
 * palette: the client's own (start.mjs brand): #f6f1e9 paper, #2a2320 ink, #a65340 terracotta action
 * type: red-hat (Red Hat Display / Red Hat Text, display 400)
 */

const v = (o: Record<string, string | number>) => o as CSSProperties;

const PALETTE = `:root {
  --p-bg: #f6f1e9; --p-surface: #ede4d8; --p-ink: #2a2320; --p-muted: #6a5c53;
  --p-accent: #a65340; --p-accent-ink: #f6f1e9; --p-action: #a65340; --p-action-ink: #f6f1e9;
  --p-inv-bg: #2a2320; --p-inv-surface: #362f2c; --p-inv-ink: #f6f1e9; --p-inv-muted: #a29c96;
  --p-inv-accent: #f6f1e9; --p-inv-accent-ink: #2a2320; --p-inv-action: #f6f1e9; --p-inv-action-ink: #2a2320;
  --font-display: "Red Hat Display", system-ui, sans-serif;
  --font-text: "Red Hat Text", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
}`;

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M3 4.5l3 3 3-3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function LandingPage() {
  return (
    <>
      {/* the page's own stylesheets, after the app's (kept in public/taste, unlayered so they win) */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        precedence="taste-fonts"
        href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400..700&family=Red+Hat+Text:wght@400..600&display=swap"
      />
      <link rel="stylesheet" precedence="taste-kit" href="/taste/system.css" />
      <link rel="stylesheet" precedence="taste-kit" href="/taste/ui/cards.css" />
      <link rel="stylesheet" precedence="taste-kit" href="/taste/motion/motion.css" />
      <link rel="stylesheet" precedence="taste-kit" href="/taste/backgrounds/backgrounds.css" />
      <link rel="stylesheet" precedence="taste-kit" href="/taste/layout/layout.css" />
      <link rel="stylesheet" precedence="taste-kit" href="/taste/icons/icon.css" />

      {/* the palette sits after the links: layout.css resets --ly-scale */}
      <style dangerouslySetInnerHTML={{ __html: PALETTE }} />

      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/hf.svg" alt="" width={26} height={26} />
            Hirah Safi
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#offers">
                Offers <Chev />
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <a className="menu-card span-4" href="#offers">
                    <div className="panel">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="frame__img"
                        src="/assets/landing/nav-session.webp"
                        alt=""
                        width={700}
                        height={1049}
                      />
                    </div>
                    <span className="t-card">Clarity &amp; Strategy Session</span>
                    <span className="t-small muted">One hour, $160</span>
                  </a>
                  <a className="menu-card span-4" href="#offers">
                    <div className="panel">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="frame__img"
                        src="/assets/landing/nav-six-weeks.webp"
                        alt=""
                        width={700}
                        height={995}
                      />
                    </div>
                    <span className="t-card">Golden Pearl Success Formula</span>
                    <span className="t-small muted">Six weeks online, $475</span>
                  </a>
                  <a className="menu-card span-4" href="#offers">
                    <div className="panel">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="frame__img"
                        src="/assets/landing/nav-workshop.webp"
                        alt=""
                        width={700}
                        height={1049}
                      />
                    </div>
                    <span className="t-card">Bloom &amp; Belong</span>
                    <span className="t-small muted">One evening in Toronto, $25</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#how">
                The hour
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#hirah">
                About
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#faq">
                Questions
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#book">
              Book a clarity session
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* ---------- hero: the photograph edge to edge, the words in a box on its calm right side */}
        <section className="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hero__bg"
            src="/assets/landing/hero-library.webp"
            alt="Hirah Safi seated in a white library room, looking towards the window"
            style={v({ '--ly-pos': '50% 62%', '--ly-pos-phone': '52% 52%' })}
            width={1920}
            height={3122}
            fetchPriority="high"
            data-source="client"
            data-subject="Hirah Safi in her studio"
          />
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__text">
                <h1 id="hero-h">Coaching for Muslim women</h1>
                <p className="hero__lead">
                  Faith-aligned coaching, in Toronto or on video. One hour on what will not move, a
                  plan in writing, $160 CAD.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#book">
                    Book a clarity session
                  </a>
                  <a className="btn btn--secondary" href="#offers">
                    See the offers
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- offers: services-list — the three prices beside one photograph of the work */}
        <section className="section" id="offers" aria-labelledby="offers-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="offers-h">Three ways to work together</h2>
                <p>
                  Start with one hour. Then six weeks online, or one evening in Toronto with
                  flowers on the table. Prices are in Canadian dollars.
                </p>
              </div>
              <ul className="rows">
                <li>
                  <span className="rows__name">
                    Clarity &amp; Strategy Session
                    <small>One hour, online or in Toronto. The plan is written before the call ends.</small>
                  </span>
                  <span className="rows__value">$160</span>
                </li>
                <li>
                  <span className="rows__name">
                    Golden Pearl Success Formula
                    <small>Six weeks online: weekly milestones, and a roadmap in writing by week six.</small>
                  </span>
                  <span className="rows__value">$475</span>
                </li>
                <li>
                  <span className="rows__name">
                    Bloom &amp; Belong
                    <small>One evening in Toronto: flowers and everything to make with, in a small circle.</small>
                  </span>
                  <span className="rows__value">$25</span>
                </li>
              </ul>
            </div>
            <div className="frame frame--photo span-6 start-7" style={v({ '--ratio': '75%' })}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="frame__img"
                src="/assets/landing/offer-portrait.webp"
                alt="Hirah Safi in a cream blazer and pale hijab, looking away from the camera"
                width={1200}
                height={1812}
                loading="lazy"
                data-source="client"
                data-subject="Hirah Safi"
              />
            </div>
          </div>
        </section>

        {/* ---------- the hour: pinned-chapters, two screens; one picture per step */}
        <section
          className="section"
          id="how"
          style={v({ '--h': 2 })}
          data-moment="pinned-chapters"
          aria-labelledby="how-h"
        >
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="how-h">How a session runs</h2>
              <ol className="mo-pc__steps">
                <li className="mo-pc__step">
                  <h3>Before: one written question</h3>
                  <p>
                    You send what will not move: a decision, a number, a conversation you keep
                    putting off. I read it before we meet.
                  </p>
                  <figure className="mo-pc__visual">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/landing/step-notes.webp"
                      alt="A notebook, pen and cup of coffee on a table"
                      width={1400}
                      height={934}
                      loading="lazy"
                      data-source="client"
                      data-subject="The notebook a session starts with"
                    />
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>The hour: the real block</h3>
                  <p>
                    Sixty minutes on the thing under the thing, named in your words, not the
                    version you give at dinner.
                  </p>
                  <figure className="mo-pc__visual">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/landing/step-reading.webp"
                      alt="Hirah Safi reading in the library room where sessions are held"
                      width={1400}
                      height={2070}
                      loading="lazy"
                      data-source="client"
                      data-subject="Hirah Safi at work"
                    />
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>After: seven days on one page</h3>
                  <p>
                    Three actions for the week and the date we check them. The page is yours to
                    keep.
                  </p>
                  <figure className="mo-pc__visual">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/landing/step-plan.webp"
                      alt="Hands holding a notebook against a blurred city street"
                      width={1400}
                      height={934}
                      loading="lazy"
                      data-source="client"
                      data-subject="The page a client leaves with"
                    />
                  </figure>
                </li>
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        {/* ---------- the belief: word-highlight, one statement in its own band */}
        <section
          className="section statement ground-surface"
          id="why"
          data-moment="word-highlight"
          aria-label="Why this works"
        >
          <div className="wrap">
            <p className="t-label">Why this works</p>
            <p className="mo-wh__text">
              Three years of self-doubt taught me that willpower alone does not hold. Faith, one
              honest hour and <strong>a written page</strong> do.
            </p>
          </div>
        </section>

        {/* ---------- who you work with: the letter beside her portrait */}
        <section className="section ground-surface" id="hirah" aria-labelledby="hirah-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="hirah-h">Who you work with</h2>
              </div>
              <p>
                I am Hirah Safi, a life and success coach in Toronto. I work with Muslim women who
                are building something and are tired of plans that leave faith outside the room.
              </p>
              <p>
                I spent three years stuck in self-doubt before I understood that strategy works
                when it is paired with softness: willpower, healing, and a room where you can say
                the whole thing.
              </p>
              <p>
                I coach online and in person, with NLP tools and a plan you can read again on a bad
                day.
              </p>
              <p className="t-small muted">500+ women coached in ten years.</p>
            </div>
            <div className="frame frame--photo frame--square span-6 start-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="frame__img"
                src="/assets/landing/hirah-portrait.webp"
                alt="Hirah Safi seated at a pale table in a white shirt and a rust hijab"
                width={1400}
                height={2088}
                loading="lazy"
                data-source="client"
                data-subject="Hirah Safi"
              />
            </div>
          </div>
        </section>

        {/* ---------- questions: every answer open */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="faq-h">Questions</h2>
                <p>The five things people ask before they book.</p>
              </div>
            </div>
            <div className="span-6 start-7">
              <div className="faq">
                <div className="faq__item">
                  <h3>What happens after I book?</h3>
                  <p>
                    You get a link to my calendar and pick the hour that works for you.
                  </p>
                </div>
                <div className="faq__item">
                  <h3>Is the $160 refundable?</h3>
                  <p>Sessions are not refundable.</p>
                </div>
                <div className="faq__item">
                  <h3>What if I need to reschedule?</h3>
                  <p>
                    Move it up to 24 hours before the session, with the link in your confirmation
                    email.
                  </p>
                </div>
                <div className="faq__item">
                  <h3>Is it online or in person?</h3>
                  <p>Both. On video, or in person in Toronto.</p>
                </div>
                <div className="faq__item">
                  <h3>What do I leave with?</h3>
                  <p>One page: three actions for the next seven days, and the date we check them.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- book: the form beside what happens next, on the surface ground */}
        <section className="section" id="book" aria-labelledby="book-h">
          <div className="wrap grid grid--top">
            <div className="span-5">
              <div className="section-head">
                <h2 id="book-h">Book a clarity session</h2>
                <p>One hour, $160 CAD. You pick the hour from my calendar after you book.</p>
              </div>
              <address className="stack-4">
                Toronto, Ontario
                <br />
                Online on video
              </address>
            </div>
            <div className="span-6 start-7">
              <div className="panel panel--flush ground-surface" style={v({ padding: 'calc(var(--s-7))' })}>
                <form
                  className="form"
                  action="/api/consult"
                  method="post"
                  data-endpoint="/api/consult"
                  data-sent="Your clarity session request is in."
                  noValidate
                >
                  <div className="field">
                    <label htmlFor="f-name">Name</label>
                    <input
                      id="f-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-describedby="f-name-err"
                    />
                    <p className="field__error" id="f-name-err" hidden>
                      Write the name the booking is under.
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-email">Email</label>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      aria-describedby="f-email-err"
                    />
                    <p className="field__error" id="f-email-err" hidden>
                      Write an email address with an @, like name@example.com.
                    </p>
                  </div>
                  <div className="field">
                    <label htmlFor="f-block">The block you bring</label>
                    <input
                      id="f-block"
                      name="message"
                      type="text"
                      autoComplete="off"
                      required
                      aria-describedby="f-block-err"
                    />
                    <p className="field__error" id="f-block-err" hidden>
                      Write one or two lines about what will not move.
                    </p>
                  </div>
                  <div className="btn-row">
                    <button className="btn btn--primary" type="submit">
                      Book a clarity session
                    </button>
                  </div>
                  <p className="form__status" role="status" data-form-status="" />
                </form>
              </div>
              <div className="frame frame--photo" style={v({ '--ratio': '45%', marginTop: 'var(--s-6)' })}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="frame__img"
                  src="/assets/landing/room-table.webp"
                  alt="Women seated around a table at a Bloom &amp; Belong evening in Toronto"
                  width={1000}
                  height={1336}
                  loading="lazy"
                  data-source="client"
                  data-subject="A workshop table at Bloom & Belong"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Bring the thing that will not move</h2>
              <p className="t-lead">One hour, $160 CAD, online or in Toronto.</p>
            </div>
            <a className="btn btn--primary btn--xl" href="#book">
              Book a clarity session
              <Arrow />
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/hf.svg" alt="" width={26} height={26} />
                  Hirah Safi
                </a>
                <p className="footer__lede">
                  Faith-aligned life and business coaching, Toronto and online.
                </p>
              </div>
              <div className="span-2 footer__col">
                <h3>Offers</h3>
                <ul>
                  <li>
                    <a href="#offers">Clarity session</a>
                  </li>
                  <li>
                    <a href="#offers">Six weeks</a>
                  </li>
                  <li>
                    <a href="#offers">Bloom &amp; Belong</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>The page</h3>
                <ul>
                  <li>
                    <a href="#how">The hour</a>
                  </li>
                  <li>
                    <a href="#hirah">About</a>
                  </li>
                  <li>
                    <a href="#faq">Questions</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Elsewhere</h3>
                <ul>
                  <li>
                    <a href="/services">Services</a>
                  </li>
                  <li>
                    <a href="/events">Events</a>
                  </li>
                  <li>
                    <a href="/about">About Hirah</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Book</h3>
                <ul>
                  <li>
                    <a href="#book">Book a clarity session</a>
                  </li>
                  <li>Toronto and online</li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 Hirah Safi Coaching &nbsp; Toronto, Ontario</span>
              <div className="socials" />
            </div>
          </div>
        </div>
      </footer>

      {/* the phone's action bar: system.js keeps it off any screen that already shows its action */}
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href="#book">
          Book a clarity session
        </a>
      </nav>

      {/* the kit's runtime: nav panels, the sheet, the hours, the form, the moments — then motion.
          The safety marks (700ms for the hero's words, 2500ms for a moment that never loaded) are set
          here too, once the tree is hydrated, so nothing touches <html> before React does. */}
      <Script id="taste-kit" strategy="afterInteractive">
        {`setTimeout(function(){document.documentElement.classList.add('m-enter-done')},700);setTimeout(function(){document.documentElement.classList.add('mo-safe')},2500);(async function(){await import('/taste/system.js');await import('/taste/motion/motion.js');await import('/taste/layout/layout.js');})()`}
      </Script>
    </>
  );
}
