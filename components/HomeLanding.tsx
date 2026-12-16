import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, CheckCircle2, MapPin } from 'lucide-react';
import type { CSSProperties } from 'react';

const d = (ms: string) => ({ '--d': ms } as CSSProperties);

/* ------------------------------------------------------------------ */
/*  Home landing — new sales sections (compact, colourful pastels).    */
/*  Named exports composed in HomePageClient around the ORIGINAL       */
/*  FeaturedEventsSection, TestimonialSection and QuizCTA garden.      */
/* ------------------------------------------------------------------ */

const pains = [
  'The same goal, circled for years — never actually started',
  'Consistency that quietly dies by week two',
  'Comparing your chapter one to someone else’s highlight reel',
  'Signing up for everything, finishing nothing on time',
  'No clear way to track your business and client progress',
  'Time management that feels like a personal failure',
];

const pillars = [
  {
    n: '01',
    title: 'Name the pattern',
    text: 'We find the belief quietly running the show — the one that turns every plan into procrastination and every launch into hesitation.',
  },
  {
    n: '02',
    title: 'Reprogram the response',
    text: 'NLP-informed, nervous-system-aware work loosens the old pattern, so calm self-trust becomes your default instead of your exception.',
  },
  {
    n: '03',
    title: 'Build on new ground',
    text: 'Only then does strategy land: a 7-day micro-plan, weekly milestones, and a roadmap your deen and your ambition can both sign off on.',
  },
];

/* ============================ HERO — the promise ============================ */

export function HeroSection() {
  return (
    <section className="s-sec s-hero-sec" aria-label="Introduction">
      <div className="s-wrap s-hero">
        <div>
          <p className="s-eyebrow s-enter" style={d('0s')}>
            Faith-aligned life &amp; success coaching
          </p>
          <h1 className="mt-4 s-enter" style={d('.08s')}>
            Coaching for ambitious Muslim women{' '}
            <span className="s-mark">done feeling stuck</span>.
          </h1>
          <p className="s-lede mt-5 s-enter" style={d('.16s')}>
            I&apos;m Hirah Safi. Through 1:1 sessions, workshops and a 6-week program, I help
            you untangle the mindset knots that keep brilliant women circling the same goals
            — so your business, your routine and your deen finally pull the same direction.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 s-enter" style={d('.24s')}>
            <Link href="/contact" className="s-btn s-btn-solid">
              Book a Discovery Session
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/quiz" className="s-btn s-btn-ghost">
              Take the free Alignment Quiz
            </Link>
          </div>
          <div className="s-facts s-enter" style={d('.32s')}>
            <span>
              <b>500+</b> women coached
            </span>
            <span>
              <b>10+</b> years
            </span>
            <span>
              <b>98%</b> success rate
            </span>
            <span>Toronto &amp; online</span>
          </div>
        </div>

        <div className="s-hero-photo s-enter" style={d('.12s')}>
          <div className="s-arch-frame">
            <div className="s-arch">
              <Image
                src="/assets/1.webp"
                alt="Hirah Safi, faith-aligned life and success coach"
                width={900}
                height={1125}
                priority
                sizes="(max-width: 900px) calc(100vw - 36px), 42vw, min(480px, 42vw)"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ MIRROR — the pain ============================ */

export function MirrorSection() {
  return (
    <section className="s-sec s-sec--tight" aria-labelledby="mirror-title">
      <div className="s-wrap s-split">
        <div>
          <p className="s-eyebrow">Sound familiar?</p>
          <h2 id="mirror-title" className="mt-3">
            The goal isn&apos;t the problem. <span className="s-mark">The pattern is.</span>
          </h2>
          <p className="s-lede mt-4">
            You don&apos;t need another productivity hack. You&apos;ve read the books, set the
            intentions, started strong — and something invisible keeps pulling you back to
            square one.
          </p>
          <p className="s-pull">
            It isn&apos;t a discipline problem. <em>It&apos;s an alignment problem</em> — and
            alignment is a skill you can be taught.
          </p>
        </div>
        <ul className="s-pains">
          {pains.map((p, i) => (
            <li key={i}>
              <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ============================ METHOD — the mechanism ============================ */

export function MethodSection() {
  return (
    <section className="s-sec s-sec--alt" aria-labelledby="method-title">
      <div className="s-wrap">
        <p className="s-eyebrow">The method</p>
        <h2 id="method-title" className="mt-3">
          How the shift actually happens
        </h2>
        <p className="s-lede mt-4">
          Inner work first, strategy second — in that order. Most coaching has it backwards,
          and that&apos;s why most plans collapse by February.
        </p>
        <div className="s-pillars">
          {pillars.map((p) => (
            <div className="s-pillar" key={p.n}>
              <span className="s-pillar-num">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 s-footnote">
          Faith-aligned by design — your deen isn&apos;t a side topic here. It&apos;s the
          foundation every step is built on.
        </p>
      </div>
    </section>
  );
}

/* ============================ OFFER — three priced doors ============================ */

export function OfferSection() {
  return (
    <section className="s-sec" aria-labelledby="offer-title">
      <div className="s-wrap">
        <p className="s-eyebrow">Work with me</p>
        <h2 id="offer-title" className="mt-3">
          Three ways to start
        </h2>
        <p className="s-lede mt-4">
          One clear next step, whichever door you come through.
        </p>

        <div className="s-offers">
          {/* 1:1 */}
          <article className="s-offer">
            <span className="s-offer-eyebrow">Fastest clarity</span>
            <h3>1:1 Clarity &amp; Strategy Session</h3>
            <div className="s-offer-price">
              <b>By booking</b>
              <small>one session, or a series</small>
            </div>
            <p className="s-offer-desc">
              A high-impact session to dissolve an urgent block — and leave with a 7-day
              micro-plan you&apos;ll actually execute.
            </p>
            <ul className="s-offer-list">
              {[
                'Pin-point the real problem',
                'Resources + micro-plan to take home',
                'Faith-conscious guidance',
              ].map((b) => (
                <li key={b}>
                  <CheckCircle2 aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="s-btn s-btn-ghost">
              Book a session
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          {/* Program — featured */}
          <article className="s-offer s-offer--star">
            <span className="s-offer-tag">Save over 60%</span>
            <span className="s-offer-eyebrow">The full transformation</span>
            <h3>The Becoming · 6-Week Program</h3>
            <div className="s-offer-price">
              <b>$475</b>
              <small>CAD · online cohort</small>
            </div>
            <p className="s-offer-desc">
              Mindset re-patterning plus a clear, blessed roadmap — realign your life, career
              and deen in six weeks. Not another course; a container.
            </p>
            <ul className="s-offer-list">
              {[
                'NLP + gentle re-patterning systems',
                'Weekly milestones & accountability',
                'Your roadmap by week 6',
              ].map((b) => (
                <li key={b}>
                  <CheckCircle2 aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link href="/events/inner-reset#apply" className="s-btn s-btn-cream">
              Reserve your seat
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>

          {/* Community */}
          <article className="s-offer">
            <span className="s-offer-eyebrow">In sisterhood</span>
            <h3>Workshops &amp; Flower Circles</h3>
            <div className="s-offer-price">
              <b>From $25</b>
              <small>CAD · limited seats each date</small>
            </div>
            <p className="s-offer-desc">
              Signature circles and workshops, online and in-person in Toronto — strategy
              disguised as making something beautiful together.
            </p>
            <ul className="s-offer-list">
              <li>
                <CalendarDays aria-hidden="true" />
                <span>Bloom &amp; Belong · Thursday, Oct 22 · $25</span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>Limberlost Place · Toronto</span>
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" />
                <span>Warm, faith-aligned community</span>
              </li>
            </ul>
            <Link href="/events" className="s-btn s-btn-ghost">
              See upcoming events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ============================ CLOSE BAND ============================ */

export function CloseBand() {
  return (
    <section className="s-band" aria-labelledby="close-title">
      <div className="s-wrap">
        <p className="s-eyebrow">Your next twelve months</p>
        <h2 id="close-title" className="mt-4">
          One honest conversation can change the whole year.
        </h2>
        <p className="mt-4">
          Bring the goal you keep circling. Leave knowing the exact next step — and with
          someone in your corner until you take it. Toronto &amp; online.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="s-btn s-btn-cream">
            Book a Discovery Session
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/services" className="s-btn s-btn-outline-light">
            See all coaching services
          </Link>
        </div>
      </div>
    </section>
  );
}
