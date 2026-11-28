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
      className="relative min-h-screen pt-24 sm:pt-28 pb-16 flex flex-col justify-between overflow-hidden"
    >
      {/* Main Architectural Editorial Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        
        {/* Top Metadata Horizon Line — Both badges wrapped in crisp frosted glass pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 sm:mb-12 border-b border-[var(--border-hairline)]">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[var(--card-bg)]/92 backdrop-blur-md border border-[var(--border-hairline)] shadow-sm">
            <img
              src="/kasak-removebg-preview.png"
              alt="Kasak Batra"
              className="w-7 h-7 rounded-full object-cover bg-[#e0531f]/15 border border-[#e0531f]/40"
              onError={(e) => {
                (e.target as HTMLElement).setAttribute('src', '/Photo1.jpg');
              }}
            />
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-primary)] font-semibold">
              Kasak Batra
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              DELHI, INDIA
            </span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--card-bg)]/92 backdrop-blur-md border border-[var(--border-hairline)] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#0d9488] animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-primary)] font-medium">
              Young Professional @ CAG of India
            </span>
          </div>
        </div>

        {/* Expansive Asymmetric Editorial Typography — Balanced so Bio & CTAs stay fully visible above the fold */}
        <div
          className="space-y-8 sm:space-y-10"
          style={{
            transform: isDesktop ? `translate3d(0, ${-scrollY * 0.08}px, 0)` : undefined,
          }}
        >
          <h1
            className="font-serif font-light text-[var(--text-primary)] tracking-[-0.03em] leading-[0.98] max-w-5xl"
            style={{
              fontSize: 'clamp(2.75rem, 6.4vw, 6.1rem)',
            }}
          >
            I turn messy data into{' '}
            <span className="relative inline-block text-[var(--accent)] italic font-normal">
              audit-ready
              <svg
                className="absolute left-0 -bottom-1.5 sm:-bottom-3 w-full h-3 sm:h-4 text-[var(--accent)] pointer-events-none overflow-visible"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-2">
            
            {/* Left Metadata Column on Desktop for Asymmetric Balance */}
            <div className="hidden lg:block lg:col-span-4">
              <div className="inline-block p-4 rounded-2xl bg-[var(--card-bg)]/85 backdrop-blur-md border border-[var(--border-hairline)] font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] space-y-1.5 shadow-sm">
                <div className="text-[var(--accent)] font-semibold flex items-center gap-2">
                  <Sparkles size={12} />
                  <span>INTERACTIVE 3D EXHIBITION</span>
                </div>
                <div>Move cursor or scroll to morph geometry</div>
              </div>
            </div>

            {/* Right Column: Readable Glassmorphic Bio Panel & Actions */}
            <div className="lg:col-span-8 space-y-6 p-6 sm:p-8 rounded-3xl bg-[var(--card-bg)]/94 backdrop-blur-xl border border-[var(--border-hairline)] shadow-xl">
              <p className="font-serif text-lg sm:text-xl lg:text-2xl text-[var(--text-primary)] font-normal leading-relaxed">
                B.Tech graduate in Artificial Intelligence &amp; Data Science, working in data analytics and remote audit at the{' '}
                <span className="underline decoration-[#e0531f]/60 decoration-1 underline-offset-4">
                  Office of the Comptroller &amp; Auditor General of India
                </span>
                . I also teach, mentor and write about machine learning.
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-hairline)]">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-mono text-xs uppercase tracking-widest font-semibold transition-all duration-300 shadow-md shadow-[#e0531f]/20 hover:-translate-y-0.5"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDownRight size={16} className="transition-transform duration-300 group-hover:rotate-[-45deg]" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-[var(--text-primary)] font-mono text-xs uppercase tracking-widest font-medium transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Get in touch</span>
                  </a>

                  <a
                    href="/Kasak_Resume.pdf"
                    download="Kasak_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full text-[var(--text-secondary)] hover:text-[var(--accent)] font-mono text-xs uppercase tracking-widest font-semibold transition-colors"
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

      {/* Minimal Architectural Key Benchmarks Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12 pt-8 border-t border-[var(--border-hairline)] relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
          <div>
            <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              94.5<span className="text-[var(--accent)]">%</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-1.5">
              B.Tech AI &amp; Data Science (2026)
            </div>
          </div>

          <div>
            <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              GATE <span className="italic text-[var(--accent)]">2026</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-1.5">
              Qualified · AI &amp; Data Science
            </div>
          </div>

          <div>
            <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              UGC <span className="italic text-[#0d9488]">NET</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-1.5">
              Qualified · Computer Science
            </div>
          </div>

          <div>
            <div className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] font-light tracking-tight">
              3 <span className="text-xl text-[var(--text-muted)]">Papers</span> + 1 <span className="italic text-[var(--accent)]">Book</span>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-1.5">
              Published ML Authorship
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;