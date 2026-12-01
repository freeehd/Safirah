import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: "Why Do I Feel Stuck When I'm Doing Everything Right?",
  description: "Feel stuck even when you're doing everything right? Take Hirah Safi's free Alignment Quiz for Muslim women and find your next clear step.",
  openGraph: {
    title: "Why Do I Feel Stuck When I'm Doing Everything Right?",
    description: "Feel stuck even when you're doing everything right? Take Hirah Safi's free Alignment Quiz for Muslim women and find your next clear step.",
    url: `${SITE_URL}/quiz`,
    siteName: 'Hirah Safi Coaching',
    images: [{ url: `${SITE_URL}/og-quiz.jpg`, width: 1200, height: 630, alt: 'Hirah Safi Coaching free Alignment Quiz' }],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Why Do I Feel Stuck When I'm Doing Everything Right?",
    description: "Feel stuck even when you're doing everything right? Take Hirah Safi's free Alignment Quiz for Muslim women and find your next clear step.",
    creator: '@hirahsafi',
  },
  alternates: { canonical: `${SITE_URL}/quiz` },
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
