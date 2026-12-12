import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollProgressBar from '../components/ScrollProgressBar';
import ZoomTransitionSection from '../components/ZoomTransitionSection';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Research from '../components/Research';
import Experience from '../components/Experience';
import EducationSection from '../components/EducationSection';
import SkillsCraft from '../components/SkillsCraft';
import Education from '../components/Education';
import Contact from '../components/Contact';

gsap.registerPlugin(ScrollTrigger);

const HomePage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }
    const refreshTimer = window.setTimeout(() => {
      if (!cancelled) ScrollTrigger.refresh();
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#14261F] text-[#16181A]">
      <ScrollProgressBar tone="portfolio" />
      <Navigation />

      {/* 1. DARK Hero — smoothly recedes into depth as Light About glides over */}
      <ZoomTransitionSection bgClass="bg-[#14261F]" zIndex={1} enableZoomOut={true}>
        <Hero />
      </ZoomTransitionSection>

      {/* 2. LIGHT About & Sticky Selected Work — clean sheet gliding over Hero */}
      <div className="relative z-[2] bg-[#F0F1EF] shadow-[0_-20px_50px_-16px_rgba(7,15,11,0.22)]">
        <About />
        <Projects />
      </div>

      {/* 3. DARK Author's Space / Writing — glides over Light, zooms out into Light Experience */}
      <ZoomTransitionSection bgClass="bg-[#14261F]" zIndex={3} topShadow={true} enableZoomOut={true}>
        <Research />
      </ZoomTransitionSection>

      {/* 4. LIGHT Work Experience & Tenure Calendars — glides over Dark, zooms out into Dark Education */}
      <ZoomTransitionSection bgClass="bg-[#F0F1EF]" zIndex={4} topShadow={true} enableZoomOut={true}>
        <Experience />
      </ZoomTransitionSection>

      {/* 5. DARK Education & Merit — glides over Light, zooms out into Light Skills */}
      <ZoomTransitionSection bgClass="bg-[#14261F]" zIndex={5} topShadow={true} enableZoomOut={true}>
        <EducationSection />
      </ZoomTransitionSection>

      {/* 6. LIGHT Skills & Craft — glides over Dark, zooms out into Dark Beyond */}
      <ZoomTransitionSection bgClass="bg-[#F0F1EF]" zIndex={6} topShadow={true} enableZoomOut={true}>
        <SkillsCraft />
      </ZoomTransitionSection>

      {/* 7. DARK Beyond the Day Job — glides over Light, zooms out into Light Contact */}
      <ZoomTransitionSection bgClass="bg-[#14261F]" zIndex={7} topShadow={true} enableZoomOut={true}>
        <Education />
      </ZoomTransitionSection>

      {/* 8. LIGHT Contact Footer — glides cleanly over Dark */}
      <ZoomTransitionSection bgClass="bg-[#F0F1EF]" zIndex={8} topShadow={true} enableZoomOut={false}>
        <Contact />
      </ZoomTransitionSection>
    </div>
  );
};

export default HomePage;
