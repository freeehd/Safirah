'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * A single action, kept within thumb reach on a long phone page.
 *
 * It appears only after the hero has been passed and hides the moment the
 * application form is on screen, so it never competes with the real form or
 * covers the closing lines. Desktop keeps the in-flow CTAs only.
 */
export default function StickyApplyBar() {
  const [pastHero, setPastHero] = useState(false);
  const [atForm, setAtForm] = useState(false);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (frame.current !== null) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        setPastHero(window.scrollY > window.innerHeight * 0.85);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const target = document.getElementById('apply');
    let observer: IntersectionObserver | undefined;
    if (target) {
      observer = new IntersectionObserver(
        ([entry]) => setAtForm(entry.isIntersecting),
        { rootMargin: '-10% 0px -10% 0px' }
      );
      observer.observe(target);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !atForm;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E7DCD8] bg-white/95 px-4 py-2 shadow-[0_-10px_28px_-20px_rgba(31,23,21,0.5)] backdrop-blur-sm motion-safe:transition-transform motion-safe:duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <p className="min-w-0 flex-1 font-lato text-[13px] font-bold uppercase leading-tight tracking-[0.1em] text-[#6B5B57]">
          8 weeks · 8 live calls
          <span className="mt-0.5 block font-normal normal-case tracking-normal text-[#7A6863]">
            Details by email
          </span>
        </p>
        <Link
          href="#apply"
          tabIndex={visible ? 0 : -1}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#7E243C] px-4 font-lato text-[14.5px] font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
        >
          Request a place
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
