'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';

const STORAGE_KEY = 'safirah_kit_popup_seen_v1';

export default function KitPopupModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.localStorage.getItem(STORAGE_KEY)) return;

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 12000);

    const onScroll = () => {
      const scrolled = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      if (scrolled > 0.55) {
        setOpen(true);
        window.removeEventListener('scroll', onScroll);
        window.clearTimeout(timer);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, '1');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          name: name.trim() || undefined,
          tagNames: ['landing-popup'],
          meta: { entry_point: 'landing_popup' },
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not subscribe right now. Please try again.');
      }

      setStatus('success');
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORAGE_KEY, '1');
      }
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2F2724]/35 backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="kit-popup-title"
        >
          <motion.div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#F5C9D6] bg-[#FCFBF9] shadow-[0_28px_70px_-20px_rgba(145,82,102,0.35)]"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Soft pastel pink top glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl opacity-70"
              style={{
                background: 'radial-gradient(circle, rgba(250, 210, 225, 0.85), transparent 70%)',
              }}
            />

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close popup"
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-[#F3DCE3] bg-white/90 text-[#6B5A5F] transition hover:bg-[#FFF0F4] hover:text-[#2F2724]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative z-10 grid sm:grid-cols-[0.88fr_1.12fr]">
              {/* Left full-bleed image panel */}
              <div className="hidden sm:block relative min-h-[380px] w-full overflow-hidden">
                <img
                  src="/assets/hirah-notebook.jpeg"
                  alt="Hirah Safi coaching notebook"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Right form content */}
              <div className="p-6 sm:p-8">
                {status === 'success' ? (
                  <div className="py-4 text-center sm:text-left space-y-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FDEBF0] text-[#C86D85]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3
                      id="kit-popup-title"
                      className="font-playfair text-2xl font-bold text-[#2F2724]"
                    >
                      You&apos;re in the circle!
                    </h3>
                    <p className="font-lato text-sm leading-relaxed text-[#524844]">
                      Thank you for joining. Watch your inbox for gentle mindset resets, practical tools, and upcoming workshop invites.
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-2 inline-flex items-center rounded-full bg-[#C86D85] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B45A72]"
                    >
                      Back to page
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C9D6] bg-[#FFF4F7] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8E4357]">
                      <Sparkles className="h-3 w-3 text-[#D97892]" />
                      Weekly Letters &amp; Invites
                    </span>

                    <h3
                      id="kit-popup-title"
                      className="mt-3 font-playfair text-2xl sm:text-[1.7rem] font-bold leading-snug text-[#2F2724]"
                    >
                      Softness &amp; clarity, sent straight to your inbox.
                    </h3>

                    <p className="mt-2 font-lato text-sm leading-relaxed text-[#524844]">
                      Get Hirah&apos;s faith-aligned mindset prompts, gentle business systems, and first access to Bloom &amp; Belong circles.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="First name (optional)"
                        aria-label="First name"
                        className="w-full rounded-2xl border border-[#F0D9E0] bg-white px-4 py-2.5 font-lato text-sm text-[#2F2724] placeholder:text-[#9C8B90] focus:border-[#C86D85] focus:outline-none focus:ring-2 focus:ring-[#FAD2E1]"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email address"
                        aria-label="Email address"
                        className="w-full rounded-2xl border border-[#F0D9E0] bg-white px-4 py-2.5 font-lato text-sm text-[#2F2724] placeholder:text-[#9C8B90] focus:border-[#C86D85] focus:outline-none focus:ring-2 focus:ring-[#FAD2E1]"
                      />

                      {status === 'error' && (
                        <p className="font-lato text-xs text-[#B43C58]">{errorMsg}</p>
                      )}

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full rounded-full bg-[#C86D85] px-6 py-3 font-lato text-sm font-semibold text-white shadow-sm transition hover:bg-[#B45A72] disabled:opacity-60"
                      >
                        {status === 'submitting' ? 'Joining...' : 'Join the Circle →'}
                      </button>

                      <p className="text-center font-lato text-[11px] text-[#8A787D]">
                        No spam, ever. Unsubscribe anytime.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
