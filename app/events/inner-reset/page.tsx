'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Minus,
  Video,
  Users,
} from 'lucide-react';
import Workbook from './workbook';
import BlurText from '@/components/BlurText';
import ProgramInterestForm from '@/components/ProgramInterestForm';
import StickyApplyBar from '@/components/StickyApplyBar';

/* ------------------------------------------------------------------ */
/* Content — taken from the programme document.                        */
/* ------------------------------------------------------------------ */

interface Week {
  week: number;
  painTag: string;
  innerVoice: string;
  breakthrough: string;
  title: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  powerWords: string[];
}

const WEEKS: Week[] = [
  {
    week: 1,
    painTag: 'Stuck and confused',
    innerVoice: '“I’m doing everything right. So why isn’t it working?”',
    breakthrough: 'Find the real problem underneath the busy',
    title: 'Why Do I Feel Stuck When I’m Doing Everything Right?',
    subtitle: 'Stop running from your own truth.',
    description:
      'You’re working hard, showing up for everyone, ticking every box, and still lying awake wondering why it isn’t working. The problem is not your effort. It is one belief sitting in your subconscious mind, blocking everything. This week we get honest about where you are and find the pattern hiding under the busy.',
    outcomes: [
      'The one pattern that has been running your life on autopilot',
      'A clear line between what you want and what you were told to want',
      'Your clarity statement — the anchor for all eight weeks',
      'Your first private 1:1 session with Hirah, so you start strong',
    ],
    powerWords: ['Clarity', 'Awareness', 'Awakening'],
  },
  {
    week: 2,
    painTag: 'No direction',
    innerVoice: '“I don’t even know what I want anymore.”',
    breakthrough: 'Turn a vague wish into a map with real steps',
    title: 'You Can’t Arrive Somewhere You Never Named',
    subtitle: 'Turn “I just want to be happy” into a map you can follow.',
    description:
      '“I just want to be happy” has been your goal for years — no wonder it keeps slipping away. This week you name exactly what you want in faith, health, love, money and purpose, and a dedicated goal-setting session turns those outcomes into steps you can take tomorrow morning.',
    outcomes: [
      'A map across faith, health, love, money and purpose',
      'Goal-setting outcomes written as clear, daily steps',
      'Why your old goals faded by February — and how to stop it repeating',
    ],
    powerWords: ['Vision', 'Direction', 'Purpose'],
  },
  {
    week: 3,
    painTag: 'Self-sabotage',
    innerVoice: '“I start strong, then fall back by Thursday.”',
    breakthrough: 'Rewire the habit instead of forcing the will',
    title: 'Your Brain Isn’t Broken. It’s Loyal.',
    subtitle: 'Stop forcing change. Start retraining your brain.',
    description:
      'You promise yourself “this time will be different,” and by Thursday you’re back to old habits. That isn’t weakness. Your brain is protecting what feels familiar, even when familiar hurts. This week you learn how habits are wired, use simple NLP tools to interrupt a pattern in the moment, and build a daily rhythm that fits your real life.',
    outcomes: [
      'How habits are wired — and how they are rewired',
      'Simple NLP tools to break a pattern the moment it starts',
      'One new habit built to last past week three',
      'Change carried by science, deep questions and the spiritual side, if you believe in a higher power',
    ],
    powerWords: ['Rewire', 'Consistency', 'Momentum'],
  },
  {
    week: 4,
    painTag: 'Limiting beliefs',
    innerVoice: '“People like me don’t get that.”',
    breakthrough: 'Name the rules you inherited and keep only what helps',
    title: 'The Rules You Never Agreed To',
    subtitle: 'Silence the voice that’s been shrinking you.',
    description:
      '“Don’t ask for too much.” “Money doesn’t come easy.” “Put everyone else first.” Some of the loudest voices in your head were never yours — they belong to a nervous system that learned her needs come last. This week you find them, question them, and keep only the ones that help you grow.',
    outcomes: [
      'Your inherited beliefs, named in your own words',
      'The belief-flip method you can use on any of them',
      'A way to honour where you come from without staying stuck there',
    ],
    powerWords: ['Release', 'Reframe', 'Reclaim'],
  },
  {
    week: 5,
    painTag: 'Waiting for change',
    innerVoice: '“I keep hoping and praying, and nothing moves.”',
    breakthrough: 'Line up what you ask for with what you do',
    title: 'Why Some Women Pray for Years and Still Feel Stuck',
    subtitle: 'Make your hopes and your actions point the same way.',
    description:
      'You’ve wished, hoped, prayed and waited, and life still looks the same. Underneath sits an old fear that being too powerful means something terrible will happen — rejection, jealousy, judgment, loss of belonging. There is one simple step most people skip between asking and receiving, and this is the week your hopes, beliefs and daily actions finally point the same way.',
    outcomes: [
      'The hidden belief that quietly cancels out what you ask for',
      'The “ask, align, act” method',
      'How to trust the outcome while still doing your part',
    ],
    powerWords: ['Faith', 'Alignment', 'Trust'],
  },
  {
    week: 6,
    painTag: 'Old heartbreak',
    innerVoice: '“I can’t let go of what happened.”',
    breakthrough: 'Close the chapter without pretending it didn’t matter',
    title: 'The Door You Keep Leaving Open',
    subtitle: 'Close the chapter without pretending it didn’t matter.',
    description:
      'A person, a betrayal, a version of you that got hurt. The chapter ended, but you keep rereading it. This week you gently close that door, calm the body and nervous system still holding the hurt, and take back the energy you have been giving to the past.',
    outcomes: [
      'Freedom from emotional ties to people no longer in your life',
      'A way to forgive without excusing, and let go without forgetting',
      'A calming practice for your body and breath when old pain returns',
    ],
    powerWords: ['Heal', 'Release', 'Peace'],
  },
  {
    week: 7,
    painTag: 'Low self-worth and money blocks',
    innerVoice: '“I always settle for less.”',
    breakthrough: 'Raise the ceiling you didn’t know you had',
    title: 'The Ceiling You Can’t See',
    subtitle: 'Stop shrinking. Start receiving.',
    description:
      'You undercharge, over-give and say “it’s fine” when it isn’t. You will only let yourself have as much as you believe you deserve. This week you find your invisible ceiling and raise it — in money, love and opportunity — and you learn to hold boundaries without guilt and without losing your softness.',
    outcomes: [
      'Your money story, and where it came from',
      'Boundary scripts for family, work and people-pleasing',
      'A worth practice you can carry into every room',
    ],
    powerWords: ['Worthy', 'Protected', 'Abundant'],
  },
  {
    week: 8,
    painTag: 'Lost identity',
    innerVoice: '“I don’t recognise who I’ve become.”',
    breakthrough: 'Become the woman who keeps the life she builds',
    title: 'Rewrite Your Story',
    subtitle: 'Walk away as the woman you’ve been praying to be.',
    description:
      'This is where it all comes together. You don’t just set new goals — you become the woman who naturally keeps them. You write your new identity story in your own words, plan for setbacks before they come, and leave with a daily routine to keep showing up as her, even when life gets loud.',
    outcomes: [
      'Your new identity story — the one you live from',
      'Your daily anchor routine and a 90-day plan',
      'Your second private 1:1 with Hirah, to lock it all in',
    ],
    powerWords: ['Embodied', 'Unshakeable', 'Becoming'],
  },
];

const VOICES = [
  {
    says: '“I’m doing everything right — so why isn’t it working?”',
    week: 1,
    short: 'Find the real problem underneath',
  },
  {
    says: '“I don’t even know what I want anymore.”',
    week: 2,
    short: 'Turn a vague wish into a map',
  },
  {
    says: '“I start strong, then fall back by Thursday.”',
    week: 3,
    short: 'Rewire the habit instead of the will',
  },
  {
    says: '“People like me don’t get that.”',
    week: 4,
    short: 'Name the rules you inherited',
  },
  {
    says: '“I keep hoping and praying, and nothing moves.”',
    week: 5,
    short: 'Line up what you ask for with what you do',
  },
  {
    says: '“I can’t let go of what happened.”',
    week: 6,
    short: 'Close the chapter, keep the lesson',
  },
  {
    says: '“I always settle for less.”',
    week: 7,
    short: 'Raise the ceiling you can’t see',
  },
];

const FAQS = [
  {
    q: 'I have tried courses and programmes before. How is this different?',
    a: 'Most of them change what you know. This changes what you do by default. Every week pairs a recorded session and a workbook of questions with a live group call, and you get two private sessions with Hirah — one at the start to set your direction, one at the end to lock it in.',
  },
  {
    q: 'I don’t have hours to spare every day. What does a week actually ask of me?',
    a: 'One recorded session you watch at your own pace, one workbook of questions, and one live call. The work is designed to fit a real week with work, family and everything else — not to replace it.',
  },
  {
    q: 'Is this religious? I’m not sure it will fit what I believe.',
    a: 'Week 5 leans on faith, and it is written so it belongs to whatever you believe in. The tools are NLP and brain science; the spiritual side is there for those who want it, and never assumed.',
  },
  {
    q: 'What if I fall behind during the eight weeks?',
    a: 'Everything is recorded and the workbooks stay yours. Families, travel and hard weeks happen. You get support through the group and a private session in Week 8 to bring it together, wherever you are by then.',
  },
  {
    q: 'Is everything online?',
    a: 'Yes. Sessions are recorded, the workbooks are yours to keep, group calls are live, and the two private sessions happen one-to-one with Hirah.',
  },
  {
    q: 'What happens after I request a place?',
    a: 'You will get an email with the full programme details, the enrolment options and a private link. Nothing is charged and nothing is booked until you choose to enrol from that email.',
  },
];

/* ------------------------------------------------------------------ */
/* Small parts                                                         */
/* ------------------------------------------------------------------ */

function Chapter({
  n,
  label,
  children,
  id,
  tone = 'canvas',
}: {
  n: string;
  label: string;
  children: React.ReactNode;
  id?: string;
  tone?: 'canvas' | 'surface' | 'ink';
}) {
  const bg =
    tone === 'surface' ? 'bg-white' : tone === 'ink' ? 'bg-[#1F1715]' : 'bg-[#FAF7F3]';
  const rule = tone === 'ink' ? 'border-white/12' : 'border-[#E7DCD8]';
  return (
    <section id={id} className={`${bg} scroll-mt-[104px] border-t ${rule}`}>
      <div className="mx-auto grid max-w-6xl gap-y-6 px-5 py-14 sm:px-8 md:grid-cols-[92px_minmax(0,1fr)] md:gap-x-12 md:py-20">
        <div className="md:sticky md:top-28 md:self-start">
          <div className="flex items-center gap-3 md:block">
            <span
              className={`font-playfair text-[14px] tabular-nums ${
                tone === 'ink' ? 'text-[#C98FA0]' : 'text-[#7E243C]'
              }`}
            >
              {n}
            </span>
            <span
              aria-hidden="true"
              className={`h-px flex-1 md:hidden ${tone === 'ink' ? 'bg-white/20' : 'bg-[#D8C3C9]'}`}
            />
            <p
              className={`font-lato text-[13px] font-bold uppercase tracking-[0.18em] md:mt-2 ${
                tone === 'ink' ? 'text-white/55' : 'text-[#7A6863]'
              }`}
            >
              {label}
            </p>
          </div>
          <span
            aria-hidden="true"
            className={`mt-4 hidden h-16 w-px md:block ${tone === 'ink' ? 'bg-white/20' : 'bg-[#D8C3C9]'}`}
          />
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Eyebrow({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <p
      className={`font-lato text-[13px] font-bold uppercase tracking-[0.2em] ${
        muted ? 'text-[#7A6863]' : 'text-[#7E243C]'
      }`}
    >
      {children}
    </p>
  );
}

function WeekRow({
  week,
  open,
  onToggle,
}: {
  week: Week;
  open: boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  const panelId = `week-panel-${week.week}`;
  const buttonId = `week-button-${week.week}`;

  return (
    <li
      className={`border-b border-[#E7DCD8] transition-colors ${
        open ? '-mx-5 bg-white px-5 sm:-mx-8 sm:px-8' : ''
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-center gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2 sm:gap-7 md:py-7"
        >
          <span
            className={`shrink-0 font-playfair text-[36px] font-bold leading-none tabular-nums transition-colors sm:text-[46px] md:text-[54px] ${
              open ? 'text-[#7E243C]' : 'text-[#8A7671] group-hover:text-[#C98FA0]'
            }`}
          >
            {String(week.week).padStart(2, '0')}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block font-lato text-[13px] font-bold uppercase tracking-[0.1em] text-[#5E4E4A]">
              Week {week.week} · {week.painTag}
            </span>
            <span
              className={`mt-1.5 block text-balance font-playfair text-[20px] font-bold leading-[1.2] transition-colors sm:text-[24px] md:text-[27px] ${
                open ? 'text-[#7E243C]' : 'text-[#1F1715] group-hover:text-[#7E243C]'
              }`}
            >
              {week.title}
            </span>
          </span>

          <span
            className={`ml-auto hidden shrink-0 font-lato text-[13px] font-bold uppercase tracking-[0.14em] text-[#B4A6A2] lg:block ${
              open ? 'invisible' : ''
            }`}
            aria-hidden="true"
          >
            {week.powerWords.join(' · ')}
          </span>

          <span
            aria-hidden="true"
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
              open
                ? 'border-[#7E243C] bg-[#7E243C] text-white'
                : 'border-[#D8C3C9] text-[#7A6863] group-hover:border-[#7E243C] group-hover:text-[#7E243C]'
            }`}
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={reduce ? undefined : { height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] md:gap-12 md:pl-[81px]">
              <div>
                <p className="font-playfair text-[19px] italic leading-snug text-[#1F1715]">
                  {week.subtitle}
                </p>
                <p className="mt-3 max-w-[58ch] font-lato text-[16px] leading-[1.75] text-[#4A3D3A]">
                  {week.description}
                </p>
                <blockquote className="mt-6 border-l-2 border-[#7E243C]/30 pl-4">
                  <p className="font-lato text-[14.5px] italic leading-relaxed text-[#5E4E4A]">
                    {week.innerVoice}
                  </p>
                  <p className="mt-1.5 font-lato text-[14px] font-bold text-[#7E243C]">
                    → {week.breakthrough}
                  </p>
                </blockquote>
              </div>

              <div className="border-t border-[#EFE6E3] pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <p className="font-lato text-[13px] font-bold uppercase tracking-[0.1em] text-[#5E4E4A]">
                  You’ll walk away with
                </p>
                <ul className="mt-3 space-y-2.5">
                  {week.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        strokeWidth={3}
                        className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#7E243C]"
                      />
                      <span className="font-lato text-[15px] leading-snug text-[#2D221F]">{item}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label={`Power words for week ${week.week}`}
                  className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-playfair text-[16px] italic text-[#7E243C]"
                >
                  {week.powerWords.map((word) => (
                    <li key={word} className="whitespace-nowrap">
                      {word}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function InnerResetPage() {
  const [openWeek, setOpenWeek] = useState<number | null>(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [applied, setApplied] = useState(false);
  const reduce = useReducedMotion();

  return (
    <main className="copy-flush min-h-screen bg-[#FAF7F3] text-[#1F1715]">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-5 pb-14 pt-32 sm:px-8 md:pb-20 md:pt-36">
        <img
          src="/assets/inner-reset-hero-bg.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF7F3] via-[#FAF7F3]/88 to-[#FAF7F3]/20 md:via-[#FAF7F3]/80 md:to-transparent"
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-[620px]">
            <p className="inline-flex items-center gap-2.5 border-b border-[#D8C3C9] pb-2 font-lato text-[13px] font-bold uppercase tracking-[0.2em] text-[#7E243C]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#7E243C]" />
              The 8-Week Inner Reset · women 25+
            </p>

            <h1 className="mt-6 font-playfair text-[2.65rem] font-bold leading-[1.04] tracking-[-0.015em] text-[#1F1715] sm:text-[3.4rem] lg:text-[3.9rem]">
              <BlurText
                as="span"
                text="Stop surviving."
                animateBy="words"
                direction="top"
                trigger="load"
                delay={30}
                blur={8}
                distance={22}
                className="gap-x-[0.2em]"
              />
              <span className="mt-1 block italic text-[#7E243C]">
                <BlurText
                  as="span"
                  text="Lead your own life."
                  animateBy="words"
                  direction="top"
                  trigger="load"
                  delay={320}
                  blur={8}
                  distance={22}
                  className="gap-x-[0.2em]"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-[50ch] font-lato text-[16.5px] leading-[1.7] text-[#3A2E2A] sm:text-[17.5px]">
              You’ve done the reading, the planners, the promises to yourself — and by Thursday
              you’re back where you started.
            </p>
            <p className="mt-3 max-w-[50ch] font-lato text-[16.5px] leading-[1.7] text-[#3A2E2A] sm:text-[17.5px]">
              It was never discipline. It’s eight weeks of honest work on the one belief quietly
              cancelling out all that effort — with Hirah, on a live call every week and privately
              twice.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#apply"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#7E243C] px-7 py-3.5 font-lato text-[16px] font-bold text-white shadow-[0_10px_30px_-12px_rgba(126,36,60,0.6)] transition-colors hover:bg-[#6B1D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
              >
                Request your place
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#roadmap"
                className="inline-flex items-center gap-1.5 border-b border-[#1F1715]/30 pb-1 font-lato text-[16px] font-semibold text-[#1F1715] transition-colors hover:border-[#7E243C] hover:text-[#7E243C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
              >
                Read the eight weeks
              </a>
            </div>

            <p className="mt-5 max-w-[46ch] font-lato text-[13.5px] leading-relaxed text-[#6B5B57]">
              Applications are open for the next group — places are confirmed in the order enrolments
              arrive.
            </p>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-4 border-t border-[#D8C3C9]/70 pt-6 sm:grid-cols-4">
            {[
              ['8', 'recorded modules'],
              ['8', 'workbooks'],
              ['8', 'live group calls'],
              ['2', 'private 1:1s'],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="min-w-0">
                  <span className="font-playfair text-[26px] font-bold leading-none text-[#7E243C]">{n}</span>
                  <span className="mt-1 block font-lato text-[13px] font-semibold uppercase tracking-[0.1em] text-[#6B5B57]">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── The line the whole page rests on ─────────────────────── */}
      <section className="border-y border-[#E7DCD8] bg-[#7E243C] px-5 py-14 sm:px-8 md:py-16">
        <p className="mx-auto max-w-4xl text-center font-playfair text-[22px] italic leading-[1.45] text-white sm:text-[27px] md:text-[30px]">
          You are not lacking discipline. You are running a programme you never chose — and it has
          been protecting you from something.
        </p>
      </section>

      {/* ── 01 Recognition — the sentence you say, and the week it lives in ── */}
      <section id="recognition" className="scroll-mt-[104px] border-t border-[#E7DCD8] bg-[#FAF7F3] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-lato text-[13px] font-bold uppercase tracking-[0.2em] text-[#7E243C]">
            01 — Recognition
          </p>
          <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-14">
            <h2 className="max-w-[26ch] text-balance font-playfair text-[32px] font-bold leading-[1.06] tracking-[-0.015em] sm:text-[46px]">
              Does any of this sound like your own voice?
            </h2>
            <p className="max-w-[40ch] font-lato text-[16px] leading-[1.75] text-[#4A3D3A] md:pb-2">
              Find yours — it opens the week that answers it.
            </p>
          </div>

          <ul className="mt-10 border-t border-[#D8C3C9]">
            {VOICES.map((voice) => (
              <li key={voice.week} className="border-b border-[#E7DCD8]">
                <a
                  href="#roadmap"
                  onClick={() => setOpenWeek(voice.week)}
                  className="group grid w-full grid-cols-1 gap-1.5 py-5 text-left transition-colors hover:bg-[#F4EEEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2 sm:grid-cols-[96px_minmax(0,1fr)_24px] sm:items-start sm:gap-x-7 sm:py-6"
                >
                  <span className="font-lato text-[13px] font-bold uppercase leading-[1.7] tracking-[0.14em] text-[#7E243C]">
                    Week {String(voice.week).padStart(2, '0')}
                  </span>

                  <span className="min-w-0">
                    <span className="block font-playfair text-[20px] italic leading-[1.3] text-[#1F1715] sm:text-[23px]">
                      {voice.says}
                    </span>
                    <span className="mt-1 block font-lato text-[14.5px] font-semibold leading-snug text-[#6B5B57]">
                      {voice.short}
                    </span>
                  </span>

                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 shrink-0 text-[#7E243C] opacity-0 transition-opacity group-hover:opacity-100 sm:mt-1.5 sm:block"
                  />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[70ch] font-lato text-[14px] text-[#6B5B57] sm:pl-[124px]">
            None of these exactly? Most women still start at week one — it is where the real pattern
            gets named.
          </p>
        </div>
      </section>

      {/* ── 02 What this is ──────────────────────────────────────── */}
      <Chapter n="02" label="The method" id="method" tone="surface">
        <h2 className="max-w-[26ch] text-balance font-playfair text-[30px] font-bold leading-[1.14] tracking-[-0.01em] sm:text-[38px]">
          Built to rewire how you live — not to inspire you for one weekend.
        </h2>
        <p className="mt-4 max-w-[56ch] font-lato text-[16.5px] leading-[1.75] text-[#4A3D3A]">
          Change that lasts comes from three things working together. This programme uses all three,
          in the same week, on the same problem.
        </p>

        <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {[
            {
              title: 'NLP tools',
              lead: 'To interrupt the pattern while it is happening.',
              text: 'Not theory. Small, specific moves you use the moment a pattern starts — when the old habit is deciding for you.',
            },
            {
              title: 'Brain science',
              lead: 'To explain why it keeps happening.',
              text: 'How habits are wired and rewired, in plain language. Your brain is protecting what feels familiar — once you can see that, you can work with it instead of against it.',
            },
            {
              title: 'A faith-friendly approach',
              lead: 'To hold whatever you already believe.',
              text: 'Week five leans on faith, and it is written so it belongs to your own. The spiritual side is there for those who want it, and never assumed.',
            },
          ].map(({ title, lead, text }) => (
            <div key={title} className="border-t border-[#E7DCD8] pt-5">
              <h3 className="font-playfair text-[19px] font-bold leading-snug">{title}</h3>
              <p className="mt-1.5 font-playfair text-[15.5px] italic leading-snug text-[#7E243C]">{lead}</p>
              <p className="mt-3 font-lato text-[15.5px] leading-[1.7] text-[#4A3D3A]">{text}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[64ch] border-l-2 border-[#7E243C]/30 pl-4 font-lato text-[15.5px] leading-[1.7] text-[#3A2E2A]">
          <span className="font-bold">And it is done with you, not for you.</span> You do the honest
          inner work; Hirah guides it — on every live call, and privately in week one and week eight.
        </p>

        <p className="mt-4 max-w-[64ch] font-lato text-[15.5px] leading-[1.7] text-[#3A2E2A]">
          <span className="font-bold">The methods have names, because you keep them:</span> the
          belief-flip, ask–align–act, boundary scripts for family and work, a calming practice for
          your body and breath, and a 90-day plan you leave with.
        </p>

        {/* The weekly rhythm — a ledger, not four feature cards */}
        <div className="mt-12 rounded-2xl border border-[#E7DCD8] bg-[#FAF7F3]">
          <div className="border-b border-[#E7DCD8] px-6 py-4">
            <p className="font-lato text-[13px] font-bold uppercase tracking-[0.1em] text-[#5E4E4A]">
              Every week, without exception
            </p>
          </div>
          <ul className="divide-y divide-[#EFE6E3]">
            {[
              {
                icon: Video,
                title: 'A recorded session you watch at your own pace',
                detail: 'One module per week, yours to revisit as often as you need.',
              },
              {
                icon: BookOpen,
                title: 'A workbook full of powerful questions',
                detail: 'The reflection work that turns insight into something you can act on.',
              },
              {
                icon: Users,
                title: 'A live group coaching call',
                detail: 'Ask, be witnessed, stay accountable with women doing the same work.',
              },
            ].map(({ icon: Icon, title, detail }) => (
              <li key={title} className="flex items-start gap-4 px-6 py-4">
                <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#7E243C]" strokeWidth={1.75} />
                <div>
                  <p className="font-lato text-[15.5px] font-bold leading-snug text-[#1F1715]">{title}</p>
                  <p className="mt-0.5 font-lato text-[14.5px] leading-snug text-[#5E4E4A]">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t border-[#E7DCD8] bg-white px-6 py-4">
            <p className="font-lato text-[15.5px] leading-snug text-[#1F1715]">
              <span className="font-bold">Plus two private one-to-one sessions with Hirah</span> — one
              in week one to set your direction, one in week eight to lock in the change.
            </p>
          </div>
        </div>
      </Chapter>

      {/* ── 03 The eight weeks — the programme itself, full width ─── */}
      <section id="roadmap" className="scroll-mt-[104px] border-t border-[#E7DCD8] bg-[#FAF7F3] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 border-b border-[#E7DCD8] pb-9 md:flex-row md:items-end md:justify-between md:gap-14">
            <div className="max-w-[32ch]">
              <p className="font-lato text-[13px] font-bold uppercase tracking-[0.2em] text-[#7E243C]">
                03 — The eight weeks
              </p>
              <h2 className="mt-4 text-balance font-playfair text-[32px] font-bold leading-[1.08] tracking-[-0.015em] sm:text-[42px]">
                Every struggle, every shift — week by week.
              </h2>
            </div>
            <p className="max-w-[40ch] font-lato text-[16px] leading-[1.75] text-[#4A3D3A] md:pb-2">
              What happens in each week, and what you walk away with.
            </p>
          </div>

          <ul>
            {WEEKS.map((week) => (
              <WeekRow
                key={week.week}
                week={week}
                open={openWeek === week.week}
                onToggle={() => setOpenWeek(openWeek === week.week ? null : week.week)}
              />
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#apply"
              className="group inline-flex items-center gap-2 rounded-full bg-[#7E243C] px-6 py-3 font-lato text-[15px] font-bold text-white transition-colors hover:bg-[#6B1D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
            >
              Request your place
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
            <p className="font-lato text-[14px] text-[#6B5B57]">Details by email.</p>
          </div>
        </div>
      </section>

      {/* ── 04 Who it's for ─────────────────────────────────────── */}
      <Chapter n="04" label="An honest fit" id="fit" tone="surface">
        <h2 className="max-w-[26ch] text-balance font-playfair text-[30px] font-bold leading-[1.14] tracking-[-0.01em] sm:text-[38px]">
          This isn’t for everyone. Here’s how to know.
        </h2>

        <div className="mt-9 grid gap-4 md:grid-cols-2 md:gap-5">
          <div className="rounded-2xl border border-[#EAD3DA] bg-[#FDF7F8] p-6 sm:p-8">
            <p className="font-lato text-[13px] font-bold uppercase tracking-[0.18em] text-[#7E243C]">
              It is for you if
            </p>
            <ul className="mt-5 space-y-4">
              {[
                'You have done the reading, the podcasts, the planners — and still loop back.',
                'You can give this an honest hour or two a week for eight weeks.',
                'You want to change what you do by default, not collect more information.',
                'You are ready to be honest in a small group, and with yourself.',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check aria-hidden="true" strokeWidth={3} className="mt-1 h-3.5 w-3.5 shrink-0 text-[#7E243C]" />
                  <span className="font-lato text-[15.5px] leading-[1.65] text-[#2D221F]">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E7DCD8] bg-[#F4F1EC] p-6 sm:p-8">
            <p className="font-lato text-[13px] font-bold uppercase tracking-[0.1em] text-[#5E4E4A]">
              It is not for you if
            </p>
            <ul className="mt-5 space-y-4">
              {[
                'You want someone else to do the work, or a quick fix in one session.',
                'You are in acute crisis and need clinical support rather than a group programme.',
                'You want theory and inspiration without practising anything between weeks.',
                'You are looking for a guarantee of a specific outcome in eight weeks.',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Minus aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-[#7A6863]" />
                  <span className="font-lato text-[15.5px] leading-[1.65] text-[#5E4E4A]">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Chapter>

      {/* ── Mid-page invitation ──────────────────────────────────── */}
      <section className="border-t border-[#E7DCD8] bg-[#FAF7F3] px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-[52ch] font-playfair text-[19px] italic leading-snug text-[#1F1715] sm:text-[21px]">
            If you read that and recognised yourself, the next step takes three minutes.
          </p>
          <a
            href="#apply"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#7E243C] px-6 py-3 font-lato text-[14.5px] font-bold text-[#7E243C] transition-colors hover:bg-[#7E243C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
          >
            Request your place
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>

      {/* ── 05 Proof — sand ground, wide, workbook at full size ───── */}
      <section id="proof" className="scroll-mt-[104px] border-t border-[#DCC8C0] bg-[#EFE4DE] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-14">
            <div className="max-w-[30ch]">
              <p className="font-lato text-[13px] font-bold uppercase tracking-[0.2em] text-[#7E243C]">
                05 — In their words
              </p>
              <h2 className="mt-4 text-balance font-playfair text-[34px] font-bold leading-[1.06] tracking-[-0.015em] sm:text-[46px]">
                What women say after working with Hirah.
              </h2>
            </div>
            <p className="max-w-[36ch] font-lato text-[16px] leading-[1.75] text-[#4A3D3A] md:pb-2">
              Two clients, in their own words — and the workbook that carries every week of the
              programme.
            </p>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            <figure className="border-t border-[#D8C3C9] pt-6">
              <blockquote className="font-playfair text-[23px] italic leading-[1.5] text-[#1F1715] sm:text-[26px]">
                “In just a few sessions, Hirah profoundly changed the way I perceive the world and, most
                importantly, the way I perceive myself. Her approach unveiled potential I had been
                overlooking my entire life.”
              </blockquote>
              <figcaption className="mt-5 font-lato text-[14px] font-bold uppercase tracking-[0.12em] text-[#7E243C]">
                Miss Ali <span className="font-normal tracking-[0.1em] text-[#6B5B57]">· 1:1 client</span>
              </figcaption>
            </figure>

            <figure className="border-t border-[#D8C3C9] pt-6">
              <blockquote className="font-playfair text-[23px] italic leading-[1.5] text-[#1F1715] sm:text-[26px]">
                “I was able to find myself and gain clarity on exactly what I want. Your way of explaining
                complex things is simple yet powerful, and you give practical tools that make a difference
                in everyday life.”
              </blockquote>
              <figcaption className="mt-5 font-lato text-[14px] font-bold uppercase tracking-[0.12em] text-[#7E243C]">
                Rehab Marzouk Mahmoud{' '}
                <span className="font-normal tracking-[0.1em] text-[#6B5B57]">· client</span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-14 border-t border-[#DCC8C0] pt-10">
            <div className="mx-auto max-w-[900px] text-center">
              <p className="font-lato text-[13px] font-bold uppercase tracking-[0.2em] text-[#7E243C]">
                Inside a workbook
              </p>
              <p className="mx-auto mt-3 max-w-[52ch] font-lato text-[15.5px] leading-[1.75] text-[#4A3D3A]">
                Every week comes with one. These are the questions that do the actual work — open it
                and turn the pages.
              </p>
            </div>
            <div className="mx-auto mt-8 h-[520px] max-w-[900px] sm:h-[660px]">
              <Workbook />
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 Hirah ─────────────────────────────────────────────── */}
      <Chapter n="06" label="Who guides you" id="hirah" tone="surface">
        <div className="grid gap-9 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-stretch md:gap-12">
          <div className="relative h-full">
            <div className="h-full overflow-hidden rounded-t-[999px] rounded-b-2xl border border-[#E7DCD8] bg-[#F3EBE7]">
              <img
                src="/assets/hirah-smile-shrug.jpeg"
                alt="Hirah Safi"
                className="h-full min-h-[300px] w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <Eyebrow>Hirah Safi</Eyebrow>
            <h2 className="mt-3 font-playfair text-[28px] font-bold leading-[1.16] sm:text-[34px]">
              Faith-aligned life and success coach.
            </h2>
            <div className="mt-5 space-y-4 font-lato text-[16px] leading-[1.75] text-[#4A3D3A]">
              <p>
                Hirah has spent more than eight years working with women on mindset and
                re-patterning — using NLP, brain science and a faith-aligned approach that leaves
                room for whatever you believe.
              </p>
              <p>
                She works on the inside first. Not affirmations on top of the same life, but the
                beliefs underneath the loop: the rules you never agreed to, the ceiling you can’t
                see, the door you keep leaving open.
              </p>
              <p>
                In this programme she is with you for all eight weeks — on every live call, and
                privately at the start and at the end.
              </p>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E7DCD8] pt-5 font-lato text-[13px] font-bold uppercase tracking-[0.14em] text-[#7A6863]">
              <li>8+ years coaching</li>
              <li>NLP &amp; re-patterning</li>
              <li>Group &amp; 1:1</li>
            </ul>
          </div>
        </div>
      </Chapter>

      {/* ── 07 Before you apply — narrow, editorial Q&A ──────────── */}
      <section id="how" className="scroll-mt-[104px] border-t border-[#E7DCD8] bg-[#FAF7F3] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="font-lato text-[13px] font-bold uppercase tracking-[0.2em] text-[#7E243C]">
            07 — Before you apply
          </p>
          <h2 className="mt-4 text-balance font-playfair text-[32px] font-bold leading-[1.1] tracking-[-0.01em] sm:text-[42px]">
            The questions women ask before they apply.
          </h2>
          <p className="mt-5 font-lato text-[16.5px] leading-[1.8] text-[#4A3D3A]">
            If yours isn’t here, ask it in a reply — it comes straight to Hirah.
          </p>

          <div className="mt-10" id="faq">
            <div className="border-t border-[#D8C3C9]">
            {FAQS.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q} className="border-b border-[#E7DCD8]">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-${i}`}
                      className="flex w-full items-start justify-between gap-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
                    >
                      <span className="font-playfair text-[18px] font-bold leading-[1.3] text-[#1F1715] sm:text-[19px]">
                        {faq.q}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`mt-0.5 h-4 w-4 shrink-0 text-[#7E243C] transition-transform ${open ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`faq-${i}`}
                        role="region"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={reduce ? undefined : { height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[64ch] pb-5 font-lato text-[16px] leading-[1.75] text-[#3A2E2A]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Apply ────────────────────────────────────────────────── */}
      <section id="apply" className="scroll-mt-[104px] border-t border-[#E7DCD8] bg-[#1F1715] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-start md:gap-14">
            <div className="md:sticky md:top-28">
              <p className="font-lato text-[13px] font-bold uppercase tracking-[0.2em] text-[#C98FA0]">
                {applied ? 'Received' : 'The next group'}
              </p>
              <h2 className="mt-3 max-w-[18ch] text-balance font-playfair text-[32px] font-bold leading-[1.1] text-[#FAF7F3] sm:text-[40px]">
                {applied ? (
                  'You’re in the queue. The rest happens in your inbox.'
                ) : (
                  <>
                    Request your place on the{' '}
                    <span className="whitespace-nowrap">8-Week Inner Reset</span>.
                  </>
                )}
              </h2>
              <p className="mt-5 max-w-[42ch] font-lato text-[16px] leading-[1.75] text-white/70">
                {applied
                  ? 'Nothing else is needed from you right now. Hirah’s email will carry the programme details, the enrolment options and your private link — take all the time you need.'
                  : 'Answer four short questions and we’ll email you the full programme details, the enrolment options and your private link. Nothing is charged, and nothing is booked, until you decide.'}
              </p>

              <ul className="mt-8 space-y-3 border-t border-white/12 pt-6">
                {(applied
                  ? [
                      'Your answers are with Hirah',
                      'Details and enrolment link by email',
                      'Reply to that email with any question',
                    ]
                  : [
                      'Takes about three minutes',
                      'Details and enrolment link by email',
                      'Places are confirmed in order',
                    ]
                ).map((t) => (
                  <li key={t} className="flex items-center gap-3 font-lato text-[14px] text-white/65">
                    <Check aria-hidden="true" strokeWidth={3} className="h-3.5 w-3.5 shrink-0 text-[#C98FA0]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <ProgramInterestForm onDone={() => setApplied(true)} />
          </div>
        </div>
      </section>

      {/* ── Close ────────────────────────────────────────────────── */}
      <section className="border-t border-[#E7DCD8] bg-[#FAF7F3] px-5 pb-28 pt-16 text-center sm:px-8 md:pb-20 md:pt-20">
        <p className="mx-auto max-w-3xl font-playfair text-[26px] italic leading-[1.45] text-[#1F1715] sm:text-[33px]">
          By week eight, you’re not just surviving your life.
        </p>
        <p className="mx-auto mt-2 max-w-3xl font-playfair text-[26px] font-bold leading-[1.45] text-[#7E243C] sm:text-[33px]">
          You’re leading it.
        </p>
        {applied ? (
          <p className="mx-auto mt-8 max-w-[42ch] font-lato text-[14px] font-semibold uppercase tracking-[0.16em] text-[#7A6863]">
            Your request is in — check your inbox
          </p>
        ) : (
          <a
            href="#apply"
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[#7E243C] px-6 py-3 font-lato text-[14.5px] font-bold text-[#7E243C] transition-colors hover:bg-[#7E243C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
          >
            Request your place
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        )}
      </section>

      <StickyApplyBar />
    </main>
  );
}
