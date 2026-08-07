'use client';

import { useEffect } from 'react';

import { BackToTop } from 'src/components/animate/back-to-top';
import { ScrollProgress, useScrollProgress } from 'src/components/animate/scroll-progress';

import { HomeCta } from '../home-cta';
import { HomeHero } from '../home-hero';
import { HomeAbout } from '../home-about';
import { HomeStats } from '../home-stats';
import { HomePricing } from '../home-pricing';
import { HomeBuilder } from '../../builder/home-builder';
import { HomeFeatures } from '../home-features';
import { HomeHowItWorks } from '../home-how-it-works';
import { HomeTestimonials } from '../home-testimonials';

// ----------------------------------------------------------------------

export function HomeView() {
  const pageProgress = useScrollProgress();

  useEffect(() => {
    const hash = window.location.hash?.replace('#', '');
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      <ScrollProgress
        variant="linear"
        progress={pageProgress.scrollYProgress}
        sx={{ position: 'fixed', zIndex: 9999 }}
      />

      <BackToTop />

      <HomeHero />
      <HomeBuilder />
      <HomeStats />
      <HomeFeatures />
      <HomeHowItWorks />
      <HomePricing />
      <HomeTestimonials />
      <HomeAbout />
      <HomeCta />
    </>
  );
}
