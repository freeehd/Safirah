import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://hirahsafi.com';

export const metadata: Metadata = {
  title: 'The 8-Week Inner Reset: From Survival to Self-Mastery',
  description:
    'An 8-week practical group intensive + 2 private 1:1 sessions with Hirah Safi. NLP tools, brain science, and a faith-friendly approach for women ready to move from survival to self-mastery.',
  openGraph: {
    title: 'The 8-Week Inner Reset: From Survival to Self-Mastery',
    description:
      '8 pre-recorded modules, PDF workbooks, live group coaching calls, and 2 private 1:1 sessions with Hirah Safi.',
    url: `${SITE_URL}/events/inner-reset`,
    siteName: 'Hirah Safi Coaching',
    images: [
      {
        url: `${SITE_URL}/og-becoming.jpg`,
        width: 1200,
        height: 630,
        alt: 'The 8-Week Inner Reset: From Survival to Self-Mastery',
      },
    ],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The 8-Week Inner Reset: From Survival to Self-Mastery',
    description:
      'An 8-week practical group intensive + 2 private 1:1 sessions with Hirah Safi.',
  },
  alternates: {
    canonical: `${SITE_URL}/events/inner-reset`,
  },
};

export default function EightWeekProgramLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
