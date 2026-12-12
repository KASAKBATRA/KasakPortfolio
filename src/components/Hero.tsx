import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import MagneticButton from './MagneticButton';

const HERO_METRICS = [
  { value: '94.5%', label: 'B.Tech AI & Data Science (2026)' },
  { value: 'GATE 2026', label: 'AI & Data Science · Qualified' },
  { value: 'UGC NET', label: 'Computer Science Applications' },
  { value: '11,000+', label: 'Public Records Audited @ CAG' },
];

const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pt-36 sm:pb-14 px-5 sm:px-10 overflow-hidden"
    >
      {/* Subtle atmospheric radial diffusion behind left editorial block */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[480px] w-[480px] rounded-full bg-[#8B5CF6]/[0.12] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-12 h-[380px] w-[380px] rounded-full bg-[#7DD3FC]/[0.08] blur-[130px]"
      />

      <div className="mx-auto w-full max-w-7xl flex-1 flex flex-col justify-center relative z-10">
        {/* Top Metadata Telemetry Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-3 sm:gap-5 mb-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C4B5FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            Young Professional · CAG of India
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C728B]">
            28.6139° N · New Delhi, IN
          </span>
        </motion.div>

        {/* Main Asymmetric Oversized Editorial Typography */}
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.24em] text-[#7DD3FC] mb-4">
              Kasak Batra — AI &amp; Data Science · Published Author
            </p>
            <h1
              className="font-display font-bold tracking-[-0.035em] text-white leading-[0.98]"
              style={{ fontSize: 'clamp(2.65rem, 6.8vw, 5.75rem)' }}
            >
              Turning messy
              <br />
              <span className="bg-gradient-to-r from-[#FFFFFF] via-[#C4B5FD] to-[#7DD3FC] bg-clip-text text-transparent">
                data into audit-
              </span>
              <br />
              ready insight.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl text-base sm:text-lg text-[#A1A7BD] leading-[1.75] font-light"
          >
            AI &amp; Data Science graduate (<strong className="text-white font-medium">94.5% B.Tech aggregate</strong>) working as a{' '}
            <strong className="text-white font-medium">Young Professional in Data Analytics &amp; Remote Audit</strong> at the{' '}
            <strong className="text-white font-medium">Office of the Comptroller &amp; Auditor General of India (CAG)</strong>. Scaling from{' '}
            <span className="text-[#7DD3FC]">0 → 11,000+ public records audited</span> through automated KNIME, SQL &amp; AWS S3 pipelines, geospatial intelligence, and teaching machine learning as the published author of{' '}
            <span className="text-[#C4B5FD]">&ldquo;Hello AI&rdquo;</span>.
          </motion.p>

          {/* Magnetic CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-white font-semibold shadow-[0_0_40px_-8px_rgba(139,92,246,0.75)] transition-all duration-300"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="/Kasak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Kasak_Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#7DD3FC]/50 hover:bg-white/[0.06] backdrop-blur-md px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-white transition-all duration-300"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="w-4 h-4 text-[#7DD3FC] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <a
              href="#publications"
              className="editorial-link ml-1 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A7BD] hover:text-white transition-colors"
            >
              Hello AI Book &amp; 3 Papers
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Metrics Strip & Scroll Cue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-7xl pt-12 relative z-10"
      >
        <div className="border-t border-white/10 pt-6 grid grid-cols-2 lg:grid-cols-5 gap-6 items-end">
          {HERO_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                {metric.value}
              </div>
              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#6C728B]">
                {metric.label}
              </div>
            </div>
          ))}

          {/* Animated Minimal Scroll Indicator */}
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="hidden lg:flex items-center justify-end gap-3 group"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A1A7BD] group-hover:text-white transition-colors">
              Scroll to explore
            </span>
            <span className="relative h-10 w-[1px] bg-white/15 overflow-hidden">
              <motion.span
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#8B5CF6] to-[#7DD3FC]"
              />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;