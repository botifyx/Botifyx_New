import React, { lazy, Suspense } from 'react';
import Seo from '@/components/Seo';
import Hero from '@/components/home/Hero';
import { StatsStrip, ServicesGrid, ProcessRail, GreenAI } from '@/components/home/CoreSections';

const ArchitectDemo = lazy(() => import('@/components/home/ArchitectDemo'));
const ImpactTabs = lazy(() => import('@/components/home/ImpactTabs'));
const FeaturedWork = lazy(() =>
  import('@/components/home/ShowcaseSections').then((m) => ({ default: m.FeaturedWork }))
);
const StackMarquee = lazy(() =>
  import('@/components/home/ShowcaseSections').then((m) => ({ default: m.StackMarquee }))
);
const SecurityTrust = lazy(() =>
  import('@/components/home/ShowcaseSections').then((m) => ({ default: m.SecurityTrust }))
);
const Testimonials = lazy(() =>
  import('@/components/home/ShowcaseSections').then((m) => ({ default: m.Testimonials }))
);
const InsightsPreview = lazy(() =>
  import('@/components/home/ShowcaseSections').then((m) => ({ default: m.InsightsPreview }))
);
const Faq = lazy(() =>
  import('@/components/home/ShowcaseSections').then((m) => ({ default: m.Faq }))
);
const FinalCta = lazy(() =>
  import('@/components/home/ShowcaseSections').then((m) => ({ default: m.FinalCta }))
);
const StickyCtaBar = lazy(() => import('@/components/home/StickyCtaBar'));

/** Home page. */
const AppLayout: React.FC = () => {
  return (
    <>
      <Seo
        title="AI-Native Digital Engineering"
        description="BotifyX designs, builds and scales secure, AI-native digital platforms that drive growth while maintaining an industry-leading low-carbon footprint."
        path="/"
      />
      <Hero />
      <StatsStrip />
      <ServicesGrid />
      <ProcessRail />
      <GreenAI />
      <Suspense fallback={null}>
        <ArchitectDemo />
        <Testimonials />
        <FeaturedWork />
        <StackMarquee />
        <SecurityTrust />
        <ImpactTabs />
        <InsightsPreview />
        <Faq />
        <FinalCta />
        <StickyCtaBar />
      </Suspense>
    </>
  );
};

export default AppLayout;
