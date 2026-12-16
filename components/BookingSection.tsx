'use client';

import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function BookingSection() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const session = String(data.get('session') || '').trim();
    const note = String(data.get('note') || '').trim();

    if (name.length < 2 || !email.includes('@')) {
      setStatus('error');
      setError('Please write your name and an email address with an @.');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message: `${session ? `Session: ${session}. ` : ''}${note || 'Requested a session from the landing page.'}`,
        }),
      });
      if (!res.ok) throw new Error('request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
      setError('That did not send. Please try again, or write through the contact page.');
    }
  }

  const field =
    'w-full rounded-2xl border bg-white/80 px-4 py-3 font-lato text-sm outline-none transition focus:ring-2';
  const fieldStyle = { borderColor: 'var(--hairline)', color: 'var(--ink)' } as React.CSSProperties;

  return (
    <section className="tf-section" id="book" aria-labelledby="book-h">
      <div className="tf-container">
        <div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr] md:items-start">
          <div>
            <span className="tf-eyebrow">Start here</span>
            <h2 id="book-h" className="tf-h2">
              Book a session
            </h2>
            <p className="tf-sub">
              Tell Hirah where you are. She replies within two working days.
            </p>

            <form onSubmit={onSubmit} className="mt-6 flex max-w-[30rem] flex-col gap-3"  noValidate>
              <label className="flex flex-col gap-1.5 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
                Name
                <input name="name" type="text" autoComplete="name" required className={field} style={fieldStyle} />
              </label>
              <label className="flex flex-col gap-1.5 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
                Email
                <input name="email" type="email" autoComplete="email" inputMode="email" required className={field} style={fieldStyle} />
              </label>
              <label className="flex flex-col gap-1.5 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
                Session
                <select name="session" className={field} style={fieldStyle} defaultValue="Clarity & Strategy Session">
                  <option>Clarity &amp; Strategy Session</option>
                  <option>Bloom &amp; Belong circle</option>
                  <option>Golden Purl Success Formula</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
                What would you like to work on?
                <textarea name="note" rows={3} className={field} style={fieldStyle} />
              </label>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-1 inline-flex items-center justify-center rounded-full px-6 py-3.5 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
                style={{ backgroundColor: 'var(--cta-color)', color: 'var(--cta-text-color)' }}
              >
                {status === 'sending' ? 'Sending…' : 'Request a session'}
              </button>

              <p className="m-0 font-lato text-xs" role="status" aria-live="polite" style={{ color: 'var(--ink-soft)' }}>
                {status === 'sent'
                  ? 'Your request is in. Hirah replies within two working days.'
                  : status === 'error'
                    ? error
                    : 'We reply within two working days.'}
              </p>
            </form>
          </div>

          <div className="flex flex-col gap-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/hirah-smile-shrug.jpeg"
                alt="Hirah Safi at a table between sessions"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <address className="font-lato text-base not-italic" style={{ color: 'var(--ink)' }}>
                Toronto, Ontario<br />Canada
              </address>
              <p className="m-0 mt-1 font-lato text-sm" style={{ color: 'var(--ink-soft)' }}>
                Circles meet in the city; sessions run online from there.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
