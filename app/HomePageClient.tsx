'use client';

import { useRouter } from 'next/navigation';
import Hero from '@/components/Hero';
import FeaturedEventsSection from '@/components/FeaturedEventsSection';
import Services from '@/components/Services';
import CommunityMomentsSection from '@/components/CommunityMomentsSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import QuizCTA from '@/components/QuizCTA';
import Benefits from '@/components/Benefits';
import TestimonialSection from '@/components/TestimonialSection';
import ShiftToSuccess from '@/components/ShiftToSuccess';
import LandingFaqSection from '@/components/LandingFaqSection';
import ClarityBannerSection from '@/components/ClarityBannerSection';
import KitPopupModal from '@/components/KitPopupModal';
import Footer from '@/components/Footer';

const HomePageClient = () => {
  const router = useRouter();

  return (
    <div className="page-wrapper">
      <KitPopupModal />
      <Hero />
      <FeaturedEventsSection />
      <Services />
      <CommunityMomentsSection />
      <HowItWorksSection />
      <QuizCTA onStartQuiz={() => router.push('/quiz')} />
      <Benefits />
      <TestimonialSection />
      <ShiftToSuccess />
      <LandingFaqSection />
      <ClarityBannerSection />
      <Footer />
    </div>
  );
};

export default HomePageClient;
