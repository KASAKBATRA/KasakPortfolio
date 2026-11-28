import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="py-16 sm:py-24 lg:py-28 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top Journal Issue Metadata Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-12 sm:mb-16 border-b border-[var(--border-hairline)] font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2 h-2 bg-[#E8B33B]" aria-hidden="true" />
            <span>RESEARCH &amp; AUDIT DOSSIER — NEW DELHI</span>
          </div>
          <div>OFFICE OF THE COMPTROLLER &amp; AUDITOR GENERAL OF INDIA (CAG)</div>
        </div>

        {/* Asymmetric Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column (7 cols): Huge Name "Kasak." + Positioning Line + Editorial Intro */}
          <div className="lg:col-span-7 space-y-6">
            <h1
              className="font-serif font-normal text-[var(--text-primary)] tracking-[-0.035em] leading-[0.92]"
              style={{
                fontSize: 'clamp(4.25rem, 11vw, 8.25rem)',
              }}
            >
              Kasak<span className="text-[#E4472B]">.</span>
            </h1>

            <p
              className="font-serif text-[var(--text-primary)] tracking-[-0.02em] leading-[1.15] pt-2"
              style={{
                fontSize: 'clamp(1.85rem, 3.6vw, 2.85rem)',
              }}
            >
              I turn messy data into{' '}
              <span className="italic underline decoration-[#E4472B] decoration-2 underline-offset-4">
                audit-ready
              </span>{' '}
              insight.
            </p>

            <p className="text-[17.5px] leading-[1.65] text-[var(--text-secondary)] max-w-[64ch] pt-2">
              AI &amp; Data Science graduate working in data analytics and remote audit at the{' '}
              <strong className="font-medium text-[var(--text-primary)]">
                Office of the Comptroller &amp; Auditor General of India
              </strong>
              , also a published author and machine learning researcher.
            </p>

            {/* Editorial Text Links (No Bouncy Buttons or Neon Gradients) */}
            <div className="pt-4 flex flex-wrap items-center gap-8 font-mono text-xs uppercase tracking-[0.14em]">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-[#E4472B] font-semibold border-b-2 border-[#E4472B] pb-1 hover:opacity-80 transition-opacity"
              >
                <span>02 — Selected Projects</span>
                <ArrowDownRight size={14} />
              </a>

              <a
                href="#writing"
                className="inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:text-[#E4472B] border-b border-[var(--border-hairline)] hover:border-[#E4472B] pb-1 transition-colors"
              >
                <span>03 — Published Writing</span>
                <ArrowDownRight size={14} />
              </a>

              <a
                href="mailto:arorakasak2005@gmail.com"
                className="inline-flex items-center gap-1.5 text-[var(--text-muted-readable)] hover:text-[#E4472B] pb-1 transition-colors"
              >
                <span>arorakasak2005@gmail.com</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Grid of 3 Stat Boxes with Thin 1px Borders, No Shadows */}
          <div className="lg:col-span-5 lg:pl-6 w-full">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted-readable)] mb-3 flex items-center justify-between">
              <span>INDEX // VERIFIED CREDENTIALS</span>
              <span>2024–2026</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 border-t border-l border-[var(--border-hairline)]">
              {/* Stat Box 1: GATE 2026 */}
              <div className="p-6 border-r border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
                  <span>NATIONAL EXAM · 01</span>
                  <span className="w-2 h-2 bg-[#E8B33B]" aria-hidden="true" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight mt-3">
                  GATE 2026
                </div>
                <div className="font-mono text-xs text-[var(--text-muted-readable)] mt-1.5">
                  Qualified — Artificial Intelligence &amp; Data Science
                </div>
              </div>

              {/* Stat Box 2: UGC NET */}
              <div className="p-6 border-r border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
                  <span>NATIONAL EXAM · 02</span>
                  <span className="w-2 h-2 bg-[#E4472B]" aria-hidden="true" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight mt-3">
                  UGC NET
                </div>
                <div className="font-mono text-xs text-[var(--text-muted-readable)] mt-1.5">
                  Qualified — Computer Science &amp; Applications
                </div>
              </div>

              {/* Stat Box 3: 4 Publications */}
              <div className="p-6 border-r border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] flex flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
                  <span>SCHOLARSHIP · 03</span>
                  <span className="w-2 h-2 bg-[#E8B33B]" aria-hidden="true" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl text-[var(--text-primary)] tracking-tight mt-3">
                  4 Publications
                </div>
                <div className="font-mono text-xs text-[var(--text-muted-readable)] mt-1.5">
                  1 Authored ML Book (Eliva Press) &amp; 3 Research Papers
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;