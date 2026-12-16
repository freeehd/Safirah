import Link from 'next/link';

export default function QuizBand() {
  return (
    <section className="tf-section" id="quiz" aria-labelledby="quiz-h">
      <div className="tf-container">
        <div
          className="rounded-[1.25rem] px-6 py-12 text-center sm:px-10 md:py-16"
          style={{
            backgroundColor: 'var(--subtle-accent)',
            border: '1px solid var(--hairline)',
          }}
        >
          <span className="tf-eyebrow">Free alignment quiz</span>

          <h2
            id="quiz-h"
            className="mx-auto mt-4 font-playfair font-bold leading-tight"
            style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.25rem)', color: 'var(--ink)', maxWidth: '26ch' }}
          >
            Why do I feel stuck when I&rsquo;m doing everything right?
          </h2>

          <p className="m-0 mx-auto mt-3 font-lato text-[15px] leading-relaxed" style={{ color: 'var(--ink-soft)', maxWidth: '46ch' }}>
            Four questions on where your intentions and your week have drifted apart, and what to do first.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3">
            <Link
              href="/quiz"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-lato text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: 'var(--cta-color)', color: 'var(--cta-text-color)' }}
            >
              Take the quiz
              <span aria-hidden="true">→</span>
            </Link>
            <span className="font-lato text-xs" style={{ color: 'var(--ink-soft)' }}>
              Takes about three minutes.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
