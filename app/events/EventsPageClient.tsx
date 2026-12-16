'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Footer from '@/components/Footer';
import FeaturedCarousel from '@/components/FeaturedCarousel';
import BrushStrokeHighlight from '@/components/BrushStrokeHighlight';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CalendarDays, MapPin, Clock, Sparkles, Star, Monitor, ChevronLeft, ChevronRight } from 'lucide-react';

const pastel = {
  accent: 'var(--highlight-color, #e8b4a8)',
  text: 'var(--text-color, #57534E)',
  subtle: 'var(--subtle-accent, #FCD5CE)'
};

const container = 'mx-auto max-w-7xl px-5 sm:px-8';
const sectionY = 'py-14 md:py-20';

function useFadeUp() {
  const prefersReduced = useReducedMotion();
  return {
    initial: { opacity: 0, y: prefersReduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: prefersReduced ? 0 : 0.6, ease: 'easeOut' }
  } as const;
}

type EventItem = {
  slug: string;
  title: string;
  date: string;
  time: string;
  city: string;
  mode: 'Online' | 'In-Person' | 'Hybrid' | 'TBA';
  short: string;
  link?: string;
};

const upcoming: EventItem[] = [
  {
    slug: 'vision-clarity-lab',
    title: 'Vision & Clarity Lab',
    date: 'TBA',
    time: 'TBA',
    city: 'Online • Zoom',
    mode: 'Online',
    short: 'A gentle deep-dive to map goals, values and next steps without overwhelm.',
    link: '/events/vision-clarity-lab'
  },
  {
    slug: 'boundaries-with-barakah',
    title: 'Boundaries with Barakah',
    date: 'TBA',
    time: 'TBA',
    city: 'Online • Zoom',
    mode: 'Online',
    short: 'Learn loving limits, nervous-system friendly planning, and sustainable pace.'
  },
  {
    slug: 'pricing-with-peace',
    title: 'Pricing with Peace',
    date: 'TBA',
    time: 'TBA',
    city: 'Online • Zoom',
    mode: 'Online',
    short: 'Step into authority, price with confidence, and hold value with softness.'
  }
];

const past: EventItem[] = [
  {
    slug: 'resilient-workshop',
    title: 'Resilient Workshop',
    date: 'Jan 31 & Feb 1, 2026',
    time: 'Ended',
    city: 'Toronto & Online',
    mode: 'Hybrid',
    short: 'A sacred space for connection, mindset mastery, and spiritual alignment. Shed the weight of isolation and find your lifelong sisterhood.'
  },
  {
    slug: 'soulmate-workshop',
    title: 'Soulmate Workshop',
    date: 'Nov 29 & 30, 2025',
    time: 'Ended',
    city: 'Toronto & Online',
    mode: 'Hybrid',
    short: 'Not a dating class — a self-rescue mission to stop outsourcing happiness and build unshakeable inner strength.'
  },
  {
    slug: 'golden-pearl',
    title: 'The Golden Pearl — Volume 3',
    date: 'May 21, 2026',
    time: 'Ended',
    city: 'Toronto & Online',
    mode: 'Hybrid',
    short: "Step into your brilliance. Find financial abundance while keeping your peace and Deen intact. This is the sanctuary you've been praying for."
  },
  {
   slug: 'free-time-management-masterclass',
   title: 'Free Time-Management Masterclass',
   date: 'July 5, 2026',
   time: 'Ended',
   city: 'Online • Zoom',
   mode: 'Online',
   short: "A warm, high-energy 75-minute masterclass for ambitious Muslim women ready to reclaim their days, set guilt-free boundaries, and build a faith-aligned routine."
  }
];

export default function EventsPageClient() {
  const fadeUp = useFadeUp();
  const [featuredIdx, setFeaturedIdx] = useState(0);

  return (
    <div className="page-wrapper min-h-screen">
      {/* HERO */}
      <section className={`relative isolate overflow-hidden ${sectionY} pb-0`}>
        <motion.div
          className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full blur-3xl -z-10"
          style={{ background: 'radial-gradient(circle, rgba(232,180,168,0.55), transparent 60%)' }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="pointer-events-none absolute -bottom-28 -left-10 h-80 w-80 rounded-full blur-3xl -z-10"
          style={{ background: 'radial-gradient(circle, rgba(250,210,225,0.5), transparent 65%)' }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className={container}>
          <motion.div {...fadeUp} className="text-center max-w-3xl mx-auto mb-4">
            <div
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs sm:text-sm"
              style={{ borderColor: pastel.accent, backgroundColor: 'rgba(232,180,168,0.10)', color: pastel.text }}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: pastel.accent }} />
              <span>Upcoming Events & Workshops</span>
            </div>
            <h1
              className="font-playfair text-4xl sm:text-5xl md:text-6xl leading-tight tracking-tight mt-4"
              style={{ color: pastel.text }}
            >
              Discover{' '}
              <BrushStrokeHighlight height="0.9em" waveWidthPercent={60} animationDuration="28s" blurred>
                your next step
              </BrushStrokeHighlight>
            </h1>
            <p className="font-lato text-lg sm:text-xl leading-relaxed opacity-90 mt-6" style={{ color: pastel.text }}>
              Join a warm, faith-aligned space to build clarity, community, and momentum — online or in person.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FEATURED CAROUSEL */}
      <FeaturedCarousel />

      {/* UPCOMING WORKSHOPS */}
      <section className={`${container} ${sectionY} pt-0`}>
        <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
          <h3 className="font-playfair text-3xl md:text-4xl font-bold" style={{ color: pastel.text }}>
            Upcoming Workshops
          </h3>
          <div className="flex items-center gap-3">
            <Badge className="bg-stone-100 text-stone-600 border-stone-200">Coming Soon</Badge>
            <Badge className="bg-stone-100 text-stone-600 border-stone-200">Online</Badge>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {upcoming.map((ev) => (
            <EventCard key={ev.slug} ev={ev} />
          ))}
        </div>
      </section>

      {/* PAST EVENTS */}
      <section className={`${container} ${sectionY} pt-0`}>
        <div className="flex items-center justify-between gap-4 flex-wrap mb-8 border-t border-stone-200/50 pt-12">
          <h3 className="font-playfair text-3xl md:text-4xl font-bold" style={{ color: pastel.text }}>
            Past Events
          </h3>
          <p className="font-lato opacity-60 italic">Memories from our previous sessions</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {past.map((ev) => (
            <EventCard key={ev.slug} ev={ev} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={`${container} ${sectionY}`}>
        <Card className="border-0 rounded-[3rem] overflow-hidden shadow-2xl ring-1 ring-stone-200/50">
          <div className="grid md:grid-cols-3">
            <div className="md:col-span-2 p-10 sm:p-14 bg-white/80 backdrop-blur">
              <h4 className="font-playfair text-3xl sm:text-4xl font-bold mb-4" style={{ color: pastel.text }}>
                Be first to know about new dates
              </h4>
              <p className="font-lato text-lg opacity-80 mb-8 max-w-xl" style={{ color: pastel.text }}>
                Join our community list and get priority access and special gifts when new workshops open.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  className="rounded-full px-8 h-12 text-base font-bold transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: 'var(--cta-color,#FFB5A7)', color: 'var(--cta-text-color,#fff)' }}
                >
                  <Link href="/waitlist">Join the Events List →</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full px-8 h-12 text-base font-bold border-2"
                  style={{ borderColor: pastel.accent, color: pastel.text }}
                >
                  <Link href="/services">See Coaching & Tiers</Link>
                </Button>
              </div>
            </div>
            <div className="relative p-10 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(160deg,#fde2e4,#fad2e1)' }}>
              <div
                className="absolute inset-0 -z-10 blur-3xl opacity-50"
                style={{ background: `radial-gradient(center, ${pastel.subtle}, transparent)` }}
              />
              <div
                className="relative z-10 w-full rounded-3xl bg-white/70 backdrop-blur-md grid place-items-center text-center p-8 ring-1 border shadow-lg"
                style={{ borderColor: 'rgba(232,180,168,0.3)', color: pastel.text }}
              >
                <div className="font-playfair text-2xl italic leading-relaxed">
                  &quot;Clarity, community, and consistency.&quot;
                </div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      <Separator className="opacity-0 h-10" />
      <Footer />
    </div>
  );
}

/* ——— components ——— */
function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold tracking-wide ring-1 shadow-sm ${className}`}
      style={{ color: pastel.text, backgroundColor: 'rgba(255,255,255,0.85)', borderColor: 'rgba(232,180,168,0.35)' }}
    >
      {children}
    </div>
  );
}

function EventCard({ ev }: { ev: EventItem }) {
  const isTBA = ev.date === 'TBA';
  const isEnded = ev.time === 'Ended';

  const content = (
    <Card
      className={`rounded-[2rem] border-0 shadow-lg transition-all ring-1 overflow-hidden bg-white/90 backdrop-blur group ${!isTBA ? 'hover:shadow-2xl hover:-translate-y-2' : ''
        }`}
      style={{ borderColor: 'rgba(232,180,168,0.2)' }}
    >
      <div className={`h-2 w-full bg-gradient-to-r ${isEnded ? 'from-stone-200 to-stone-300' : 'from-[#F5EAC8] to-[#D4AF37]'}`} />
      <CardHeader className="pb-3 border-b border-stone-100/50">
        <CardTitle className="font-playfair text-2xl group-hover:text-yellow-800 transition-colors" style={{ color: pastel.text }}>
          {ev.title}
        </CardTitle>
        <div
          className="mt-3 grid gap-2 text-sm font-lato opacity-80"
          style={{ color: pastel.text }}
        >
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 opacity-50" /> {ev.date}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 opacity-50" /> {ev.time}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 opacity-50" /> {ev.city}
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-5 space-y-6">
        <p className="font-lato text-base opacity-90 leading-relaxed" style={{ color: pastel.text }}>
          {ev.short}
        </p>
        {(!isTBA && !isEnded) && (
          <div className="pt-2 text-sm font-bold uppercase tracking-widest flex items-center gap-2 transition-all group-hover:gap-3" style={{ color: '#9C7A1A' }}>
            Explore Session <Sparkles size={14} />
          </div>
        )}
        {isEnded && (
          <div className="pt-2 text-xs font-bold uppercase tracking-widest text-stone-400">
            Session Completed
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <motion.div whileHover={!isTBA ? { scale: 1.01 } : {}}>
      {isTBA && !ev.link ? content : <Link href={ev.link || `/events/${ev.slug}`}>{content}</Link>}
    </motion.div>
  );
}

function ImagePlaceholder({ ratio = '4/3', src }: { ratio?: '1/1' | '4/3' | '16/9'; src?: string }) {
  const paddingMap: Record<string, string> = { '1/1': 'pb-[100%]', '4/3': 'pb-[75%]', '16/9': 'pb-[56.25%]' };
  return (
    <div
      className={`relative w-full ${paddingMap[ratio]} rounded-[2rem] overflow-hidden group border shadow-xl bg-white/70 backdrop-blur`}
      style={{ borderColor: 'rgba(212, 175, 55, 0.2)' }}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        (e.currentTarget as HTMLElement).style.setProperty('--x', x + '%');
        (e.currentTarget as HTMLElement).style.setProperty('--y', y + '%');
      }}
    >
      <div className="absolute inset-0 bg-stone-100 grid place-items-center">
        <img
          src={src || "/assets/8.webp"}
          alt="Hirah Safi coaching workshop - Faith-aligned women's empowerment event"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-transparent transition-colors duration-500" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{
          background:
            'radial-gradient(200px 200px at var(--x,50%) var(--y,50%), rgba(212, 175, 55, 0.15), transparent 70%)'
        }}
      />
    </div>
  );
}
