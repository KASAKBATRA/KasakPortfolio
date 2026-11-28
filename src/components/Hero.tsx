import React, { useState, useEffect } from 'react';
import { ArrowDownRight, Download, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-screen pt-32 sm:pt-40 pb-24 flex flex-col justify-between overflow-hidden"
    >
      {/* Main Architectural Editorial Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        
        {/* Top Metadata Horizon Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-14 sm:mb-20 border-b border-[var(--border-hairline)]">
          <div className="flex items-center gap-3">
            <img
              src="/kasak-removebg-preview.png"
              alt="Kasak Batra"
              className="w-8 h-8 rounded-full object-cover bg-[#ff6a2b]/15 border border-[#ff6a2b]/40"
              onError={(e) => {
                (e.target as HTMLElement).setAttribute('src', '/Photo1.jpg');
              }}
            />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-semibold">
              Kasak Batra
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              DELHI, INDIA
            </span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 dark:bg-[#141310]/85 backdrop-blur-md border border-[var(--border-hairline)]">
            <span className="w-2 h-2 rounded-full bg-[#2dd4bf] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-primary)] font-medium">
              Young Professional @ CAG of India
            </span>
          </div>
        </div>

        {/* Expansive Asymmetric Editorial Typography */}
        <div
          className="space-y-12 sm:space-y-16"
          style={{
            transform: isDesktop ? `translate3d(0, ${-scrollY * 0.12}px, 0)` : undefined,
          }}
        >
          <h1
            className="font-serif font-light text-[var(--text-primary)] tracking-[-0.03em] leading-[0.94] max-w-6xl"
            style={{
              fontSize: 'clamp(3.2rem, 8.8vw, 8.2rem)',
            }}
          >
            I turn messy data into{' '}
            <span className="relative inline-block text-[#ff6a2b] italic font-normal">
              audit-ready
              <svg
                className="absolute left-0 -bottom-2 sm:-bottom-4 w-full h-3 sm:h-5 text-[#ff6a2b] pointer-events-none overflow-visible"
                viewBox="0 0 260 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 13C65 5 185 3 257 11"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            insight.
          </h1>

          {/* Floating Editorial Bio & Action Bar with Generous Negative Space */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-4">
            
            {/* Left Spacer on Desktop for Asymmetric Balance */}
            <div className="hidden lg:block lg:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)] space-y-1.5">
                <div className="text-[#ff6a2b] font-semibold flex items-center gap-2">
                  <Sparkles size={12} />
                  <span>STAGE 00 // CHAOS TELEMETRY</span>
                </div>
                <div>Scroll to validate 2,600+ data nodes</div>
              </div>
            </div>

            {/* Right Column: Readable Glassmorphic Bio Panel & Actions */}
            <div className="lg:col-span-8 space-y-8 p-6 sm:p-10 rounded-3xl bg-white/90 dark:bg-[#141310]/85 backdrop-blur-xl border border-[var(--border-hairline)] shadow-2xl">
              <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-[var(--text-primary)] font-light leading-relaxed">
                B.Tech graduate in Artificial Intelligence &amp; Data Science, working in data analytics and remote audit at the{' '}
                <span className="underline decoration-[#ff6a2b]/60 decoration-1 underline-offset-4">
                  Office of the Comptroller &amp; Auditor General of India
                </span>
                . I also teach, mentor and write about machine learning.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-[var(--border-hairline)]">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#ff6a2b] hover:bg-[#ff7e45] text-white font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-lg shadow-[#ff6a2b]/25 hover:-translate-y-0.5"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDownRight size={16} className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[#ff6a2b] text-[var(--text-primary)] font-mono text-xs uppercase tracking-widest font-medium transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Get in touch</span>
                  </a>

                  <a
                    href="/Kasak_Resume.pdf"
                    download="Kasak_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-4 rounded-full text-[var(--text-secondary)] hover:text-[#ff6a2b] font-mono text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    <Download size={14} />
                    <span>Resume PDF</span>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Minimal Architectural Key Benchmarks Ribbon (No Cluttered Boxes) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-24 pt-10 border-t border-[var(--border-hairline)] relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          <div>
            <div className="font-serif text-4xl sm:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              94.5<span className="text-[#ff6a2b]">%</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-2">
              B.Tech AI &amp; Data Science (2026)
            </div>
          </div>

          <div>
            <div className="font-serif text-4xl sm:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              GATE <span className="italic text-[#ff6a2b]">2026</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-2">
              Qualified · AI &amp; Data Science
            </div>
          </div>

          <div>
            <div className="font-serif text-4xl sm:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              UGC <span className="italic text-[#2dd4bf]">NET</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-2">
              Qualified · Computer Science
            </div>
          </div>

          <div>
            <div className="font-serif text-4xl sm:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              3 <span className="text-2xl text-[var(--text-muted)]">Papers</span> + 1 <span className="italic text-[#ff6a2b]">Book</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-2">
              Published ML Authorship
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;