import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Layers } from 'lucide-react';
import Hero from '../components/Hero';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Research from '../components/Research';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';
import TechHoloCanvas from '../components/TechHoloCanvas';
import SlidePageFlipWrapper from '../components/SlidePageFlipWrapper';

interface SlideMeta {
  num: string;
  code: string;
  title: string;
  anchor: string;
}

const SLIDES: SlideMeta[] = [
  { num: '01', code: 'SYS-00', title: 'AI & Audit Telemetry Core', anchor: 'hero-slide' },
  { num: '02', code: 'AUD-01', title: 'Experience & CAG Pipelines', anchor: 'experience-slide' },
  { num: '03', code: 'AUD-02', title: '3D Projects Architecture', anchor: 'projects-slide' },
  { num: '04', code: 'AUD-03', title: 'Publications & 3D Book "Hello AI"', anchor: 'publications-slide' },
  { num: '05', code: 'AUD-04', title: 'Neural & Data Skills Matrix', anchor: 'skills-slide' },
  { num: '06', code: 'AUD-05', title: 'Education & GATE / UGC NET', anchor: 'education-slide' },
  { num: '07', code: 'AUD-06', title: 'Command Dispatch & Sign-Off', anchor: 'contact-slide' },
];

const HomePage: React.FC = () => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [flipTriggers, setFlipTriggers] = useState<Record<number, number>>({});

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      for (let i = 0; i < SLIDES.length; i++) {
        const el = document.getElementById(SLIDES[i].anchor);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.25) {
            setActiveSlideIdx(i);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const flipToSlide = (targetIndex: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, targetIndex));
    setActiveSlideIdx(clamped);
    setFlipTriggers((prev) => ({
      ...prev,
      [clamped]: (prev[clamped] || 0) + 1,
    }));

    const el = document.getElementById(SLIDES[clamped].anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen text-slate-900 pb-24">
      {/* Interactive 3D Holographic Background Canvas */}
      <TechHoloCanvas currentSlide={activeSlideIdx} scrollProgress={scrollProgress} />

      {/* 3D Book Page-Flip / PowerPoint Slide Deck Stream */}
      <div className="relative z-10 pt-4 sm:pt-6 space-y-2">
        <SlidePageFlipWrapper
          id="hero-slide"
          slideNumber="01"
          slideCode="SYS-00"
          slideTitle="AI & Audit Telemetry Core"
          forceFlipTrigger={flipTriggers[0] || 0}
        >
          <Hero />
        </SlidePageFlipWrapper>

        <SlidePageFlipWrapper
          id="experience-slide"
          slideNumber="02"
          slideCode="AUD-01"
          slideTitle="Experience & Remote Audit Pipelines"
          forceFlipTrigger={flipTriggers[1] || 0}
        >
          <Experience />
        </SlidePageFlipWrapper>

        <SlidePageFlipWrapper
          id="projects-slide"
          slideNumber="03"
          slideCode="AUD-02"
          slideTitle="3D Projects & System Architecture"
          forceFlipTrigger={flipTriggers[2] || 0}
        >
          <Projects />
        </SlidePageFlipWrapper>

        <SlidePageFlipWrapper
          id="publications-slide"
          slideNumber="04"
          slideCode="AUD-03"
          slideTitle="Publications & 3D Book Hello AI"
          forceFlipTrigger={flipTriggers[3] || 0}
        >
          <Research />
        </SlidePageFlipWrapper>

        <SlidePageFlipWrapper
          id="skills-slide"
          slideNumber="05"
          slideCode="AUD-04"
          slideTitle="Neural & Data Skills Matrix"
          forceFlipTrigger={flipTriggers[4] || 0}
        >
          <Skills />
        </SlidePageFlipWrapper>

        <SlidePageFlipWrapper
          id="education-slide"
          slideNumber="06"
          slideCode="AUD-05"
          slideTitle="Education & GATE / UGC NET"
          forceFlipTrigger={flipTriggers[5] || 0}
        >
          <Education />
        </SlidePageFlipWrapper>

        <SlidePageFlipWrapper
          id="contact-slide"
          slideNumber="07"
          slideCode="AUD-06"
          slideTitle="Command Dispatch & Sign-Off"
          forceFlipTrigger={flipTriggers[6] || 0}
        >
          <Contact />
        </SlidePageFlipWrapper>
      </div>

      {/* Floating 3D PowerPoint / Book Page-Flip Deck Controller Bar */}
      <div className="fixed bottom-5 left-4 sm:left-6 z-40 flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/95 text-white border border-indigo-400/40 shadow-[0_12px_35px_rgba(15,23,42,0.35)] backdrop-blur-md font-mono text-xs">
        <button
          type="button"
          onClick={() => flipToSlide(activeSlideIdx - 1)}
          disabled={activeSlideIdx === 0}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-indigo-600 disabled:opacity-35 transition-colors"
          aria-label="Flip to previous book slide"
          title="Previous Slide (3D Page Flip)"
        >
          <ChevronLeft size={15} />
        </button>

        <div className="px-2 flex items-center gap-2">
          <BookOpen size={13} className="text-cyan-400" />
          <span className="text-[11px] uppercase tracking-wider font-bold text-cyan-300">
            PAGE 0{activeSlideIdx + 1} / 07
          </span>
          <span className="hidden md:inline text-[10px] text-slate-400">
            · {SLIDES[activeSlideIdx]?.title}
          </span>
        </div>

        <button
          type="button"
          onClick={() => flipToSlide(activeSlideIdx + 1)}
          disabled={activeSlideIdx === SLIDES.length - 1}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 disabled:opacity-35 text-[11px] font-bold uppercase tracking-wider transition-all"
          aria-label="Flip to next book slide"
          title="Flip Next Page (3D Slide Transition)"
        >
          <span className="hidden sm:inline">Flip Page</span>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default HomePage;
