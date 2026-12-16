'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, MailCheck } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;

const PULLS = [
  'I feel stuck, even though I’m doing everything right',
  'I start strong and fall back within days',
  'There are old rules and beliefs I can’t shake',
  'I want to close a chapter I keep rereading',
  'Something else is pulling me here',
];

type Status = 'idle' | 'submitting' | 'done' | 'error';

interface Fields {
  pull: string;
  tried: string;
  costing: string;
  firstName: string;
  email: string;
  consent: boolean;
}

const EMPTY: Fields = { pull: '', tried: '', costing: '', firstName: '', email: '', consent: false };

export default function ProgramInterestForm({ onDone }: { onDone?: () => void } = {}) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<0 | 1>(0);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [delivery, setDelivery] = useState<'email' | 'manual'>('email');
  const cardRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validateStepOne = () => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.pull) next.pull = 'Choose the one that fits closest.';
    if (!fields.costing.trim()) next.costing = 'A sentence is enough.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateAll = () => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.firstName.trim()) next.firstName = 'We’d like to know what to call you.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
      next.email = 'Enter an email address we can reach you at.';
    if (!fields.consent) next.consent = 'Please confirm we can email you the details.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const focusFirstError = (keys: string[]) => {
    const first = keys[0];
    if (!first) return;
    const el = cardRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
    el?.focus();
  };

  const goToStepTwo = () => {
    if (!validateStepOne()) {
      focusFirstError(Object.keys(errors));
      return;
    }
    setStep(1);
    requestAnimationFrame(() => cardRef.current?.querySelector<HTMLElement>('[data-field="firstName"]')?.focus());
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateAll()) {
      requestAnimationFrame(() => {
        const el = cardRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        el?.focus();
      });
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/program-interest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fields.firstName.trim(),
          email: fields.email.trim(),
          pull: fields.pull,
          tried: fields.tried.trim(),
          costing: fields.costing.trim(),
          source: '8-week-inner-reset',
        }),
      });

      if (!res.ok) throw new Error('Request failed');
      const data = (await res.json().catch(() => ({}))) as { emailed?: boolean };
      setDelivery(data.emailed ? 'email' : 'manual');
      setStatus('done');
      onDone?.();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="rounded-2xl border border-white/15 bg-white p-8 text-center sm:p-10"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#FDF0F4]">
          <MailCheck aria-hidden="true" className="h-6 w-6 text-[#7E243C]" strokeWidth={1.75} />
        </div>
        <h3 className="mt-5 font-playfair text-[26px] font-bold leading-tight text-[#1F1715]">
          {fields.firstName ? `Thank you, ${fields.firstName}.` : 'Thank you.'}
        </h3>
        <p className="mx-auto mt-3 max-w-[44ch] font-lato text-[15px] leading-[1.75] text-[#4A3D3A]">
          {delivery === 'email' ? (
            <>
              Your request is in. The full programme details and your private enrolment link are on
              their way to{' '}
              <span className="font-semibold text-[#1F1715]">{fields.email}</span>. If it hasn’t
              arrived in ten minutes, check your promotions folder.
            </>
          ) : (
            <>
              Your request is in and Hirah will email{' '}
              <span className="font-semibold text-[#1F1715]">{fields.email}</span> with the full
              programme details and the enrolment link. Nothing is charged until you choose to enrol.
            </>
          )}
        </p>
        <p className="mx-auto mt-5 max-w-[44ch] font-lato text-[14px] leading-relaxed text-[#6B5B57]">
          Places in the next group are confirmed in the order enrolments arrive.
        </p>
      </motion.div>
    );
  }

  return (
    <div
      ref={cardRef}
      className="rounded-2xl border border-white/15 bg-white p-6 sm:p-8"
    >
      {/* Progress: two segments, named, not a percentage */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          {[0, 1].map((i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-1 w-8 rounded-full ${i <= step ? 'bg-[#7E243C]' : 'bg-[#E7DCD8]'}`}
            />
          ))}
        </div>
        <p className="font-lato text-[13px] font-bold uppercase tracking-[0.16em] text-[#7A6863]">
          Step {step + 1} of 2
          <span className="hidden sm:inline">
            {' '}· {step === 0 ? 'Where you are' : 'Where to send it'}
          </span>
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === 'error' && (
          <motion.div
            key="error"
            role="alert"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={reduce ? undefined : { opacity: 1, height: 'auto' }}
            exit={reduce ? undefined : { opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-5 rounded-xl border border-[#E9BFC3] bg-[#FCECEE] px-4 py-3">
              <p className="font-lato text-[15px] leading-snug text-[#7A2B2E]">
                Something went wrong sending that. Your answers are still here — try again, or email{' '}
                <a href="mailto:hello@safirahcoaching.com" className="font-semibold underline">
                  hello@safirahcoaching.com
                </a>
                .
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="mt-6" noValidate>
        {step === 0 ? (
          <div className="space-y-6">
            <fieldset>
              <legend className="font-lato text-[16px] font-semibold leading-snug text-[#1F1715]">
                What’s pulling you here right now?
              </legend>
              <div className="mt-3 space-y-2" data-field="pull" tabIndex={-1}>
                {PULLS.map((option) => {
                  const selected = fields.pull === option;
                  return (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition-colors ${
                        selected
                          ? 'border-[#7E243C] bg-[#FDF7F8]'
                          : 'border-[#D8C3C9] bg-white hover:border-[#C98FA0]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pull"
                        value={option}
                        checked={selected}
                        onChange={() => set('pull', option)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                          selected ? 'border-[#7E243C]' : 'border-[#B4A6A2]'
                        }`}
                      >
                        {selected && <span className="h-2 w-2 rounded-full bg-[#7E243C]" />}
                      </span>
                      <span className="font-lato text-[15px] leading-snug text-[#2D221F]">{option}</span>
                    </label>
                  );
                })}
              </div>
              {errors.pull && (
                <p className="mt-2 font-lato text-[13.5px] text-[#A23437]">{errors.pull}</p>
              )}
            </fieldset>

            <div>
              <label
                htmlFor="tried"
                className="block font-lato text-[16px] font-semibold leading-snug text-[#1F1715]"
              >
                What have you already tried? <span className="font-normal text-[#7A6863]">(optional)</span>
              </label>
              <input
                id="tried"
                data-field="tried"
                type="text"
                value={fields.tried}
                onChange={(e) => set('tried', e.target.value)}
                placeholder="Journals, planners, courses, therapy…"
                className="mt-2 w-full rounded-xl border border-[#D8C3C9] bg-[#FDFCFB] px-4 py-3 font-lato text-[16px] text-[#1F1715] placeholder:text-[#A08D89] focus:border-[#7E243C] focus:outline-none focus:ring-2 focus:ring-[#7E243C]/25"
              />
            </div>

            <div>
              <label
                htmlFor="costing"
                className="block font-lato text-[16px] font-semibold leading-snug text-[#1F1715]"
              >
                What is this costing you right now — in energy, time, peace, or money?
              </label>
              <textarea
                id="costing"
                data-field="costing"
                rows={3}
                value={fields.costing}
                onChange={(e) => set('costing', e.target.value)}
                aria-invalid={Boolean(errors.costing)}
                aria-describedby={errors.costing ? 'costing-error' : undefined}
                placeholder="One or two honest sentences is plenty."
                className="mt-2 w-full resize-y rounded-xl border border-[#D8C3C9] bg-[#FDFCFB] px-4 py-3 font-lato text-[16px] leading-relaxed text-[#1F1715] placeholder:text-[#A08D89] focus:border-[#7E243C] focus:outline-none focus:ring-2 focus:ring-[#7E243C]/25"
              />
              {errors.costing && (
                <p id="costing-error" className="mt-2 font-lato text-[13.5px] text-[#A23437]">
                  {errors.costing}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={goToStepTwo}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7E243C] px-6 py-3.5 font-lato text-[16px] font-bold text-white transition-colors hover:bg-[#6B1D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
            >
              Continue
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="block font-lato text-[16px] font-semibold leading-snug text-[#1F1715]"
                >
                  First name
                </label>
                <input
                  id="firstName"
                  data-field="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={fields.firstName}
                  onChange={(e) => set('firstName', e.target.value)}
                  aria-invalid={Boolean(errors.firstName)}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                  className="mt-2 w-full rounded-xl border border-[#D8C3C9] bg-[#FDFCFB] px-4 py-3 font-lato text-[16px] text-[#1F1715] focus:border-[#7E243C] focus:outline-none focus:ring-2 focus:ring-[#7E243C]/25"
                />
                {errors.firstName && (
                  <p id="firstName-error" className="mt-2 font-lato text-[13.5px] text-[#A23437]">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-lato text-[16px] font-semibold leading-snug text-[#1F1715]"
                >
                  Email
                </label>
                <input
                  id="email"
                  data-field="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => set('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[#D8C3C9] bg-[#FDFCFB] px-4 py-3 font-lato text-[16px] text-[#1F1715] placeholder:text-[#A08D89] focus:border-[#7E243C] focus:outline-none focus:ring-2 focus:ring-[#7E243C]/25"
                />
                {errors.email && (
                  <p id="email-error" className="mt-2 font-lato text-[13.5px] text-[#A23437]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="consent" className="flex cursor-pointer items-start gap-3">
                <input
                  id="consent"
                  data-field="consent"
                  type="checkbox"
                  checked={fields.consent}
                  onChange={(e) => set('consent', e.target.checked)}
                  aria-invalid={Boolean(errors.consent)}
                  aria-describedby={errors.consent ? 'consent-error' : undefined}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#7E243C]"
                />
                <span className="font-lato text-[15px] leading-snug text-[#4A3D3A]">
                  Email me the programme details and my enrolment link. No charge, and I can opt out
                  of anything at any time.
                </span>
              </label>
              {errors.consent && (
                <p id="consent-error" className="mt-2 font-lato text-[13.5px] text-[#A23437]">
                  {errors.consent}
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D8C3C9] px-5 py-3 font-lato text-[15px] font-semibold text-[#1F1715] transition-colors hover:border-[#7E243C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#7E243C] px-6 py-3.5 font-lato text-[16px] font-bold text-white transition-colors hover:bg-[#6B1D32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7E243C] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#C98FA0]"
              >
                {status === 'submitting' ? 'Sending…' : 'Send my request'}
                {status !== 'submitting' && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </button>
            </div>

            <p className="flex items-center gap-2 font-lato text-[13px] leading-relaxed text-[#7A6863]">
              <Check aria-hidden="true" strokeWidth={3} className="h-3.5 w-3.5 shrink-0 text-[#7E243C]" />
              Your answers go to Hirah only. Nothing is charged on this page.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
