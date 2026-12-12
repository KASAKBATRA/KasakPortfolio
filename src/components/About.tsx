import React from 'react';
import { motion } from 'framer-motion';

const EDITORIAL_PILLARS = [
  {
    index: '01',
    title: 'Who I Am',
    accent: 'text-[#C4B5FD]',
    copy: "I'm Kasak, an AI & Data Science enthusiast who thrives on curiosity, logic, and the drive to build intelligent solutions. I enjoy transforming raw data into actionable insights and creating AI-powered systems that solve meaningful problems.",
  },
  {
    index: '02',
    title: 'What I Love',
    accent: 'text-[#7DD3FC]',
    copy: "Diving deep into data patterns, training models, visualizing insights, and bringing AI concepts to life. I'm passionate about blending technical depth with creativity — whether it's through dashboards, machine learning, or automation.",
  },
  {
    index: '03',
    title: 'My Goal',
    accent: 'text-[#C4B5FD]',
    copy: 'To grow as a data-driven problem solver, contribute to impactful AI projects, and help organizations make smarter decisions through innovation, precision, and responsible use of technology.',
  },
  {
    index: '04',
    title: 'My Approach',
    accent: 'text-[#22D3EE]',
    copy: 'I believe in clean, ethical, and efficient AI. I focus on clarity, continuous learning, and aligning intelligent systems with human needs. I follow best practices and stay in sync with evolving tools and trends in AI and data science.',
  },
];

const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-28 sm:py-36 px-5 sm:px-10"
    >
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Top Editorial Divider & Chapter Marker */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-between border-t border-white/10 pt-6 mb-14"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
            01 // Editorial Dossier — About Me
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C728B]">
            Curiosity · Rigor · Ethical AI
          </span>
        </motion.div>

        {/* Asymmetric Magazine Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Oversized Typographic Lead (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-8"
          >
            <h2
              id="about-heading"
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.04]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.6rem)' }}
            >
              Where statistical
              <br />
              precision meets
              <br />
              <span className="text-[#C4B5FD]">human intent.</span>
            </h2>

            <div className="w-16 h-[1px] bg-gradient-to-r from-[#8B5CF6] to-transparent" />

            {/* Layered Editorial Portrait & Identity Stamp (Non-cliché offset treatment) */}
            <div className="relative pt-2">
              <div className="glass-panel rounded-2xl p-5 flex items-center gap-5 max-w-sm">
                <div className="relative h-16 w-16 shrink-0 rounded-full overflow-hidden border border-[#8B5CF6]/40 bg-[#121526]">
                  <img
                    src="/kasak-removebg-preview.png"
                    alt="Kasak Batra"
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="font-display text-base font-bold text-white">
                    Kasak Batra
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DD3FC] mt-0.5">
                    Young Professional @ CAG
                  </div>
                  <div className="text-xs text-[#A1A7BD] mt-1">
                    B.Tech AI &amp; DS · Author of &ldquo;Hello AI&rdquo;
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Staggered 4-Pillar Editorial Columns (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
            {EDITORIAL_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group border-t border-white/10 pt-6 space-y-3 ${
                  idx % 2 === 1 ? 'sm:mt-10' : ''
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span className={pillar.accent}>{pillar.index}</span>
                  <span className="h-[1px] w-8 bg-white/10 group-hover:w-14 group-hover:bg-[#8B5CF6] transition-all duration-500" />
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#A1A7BD] leading-[1.8] font-light">
                  {pillar.copy}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Full-Width Atmospheric Philosophy Statement */}
        <motion.blockquote
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-24 sm:mt-28 glass-panel rounded-3xl px-7 py-10 sm:px-14 sm:py-14 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-56 w-96 rounded-full bg-[#8B5CF6]/15 blur-[100px]"
          />
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#7DD3FC]">
              Manifesto // Human-Centered Intelligence
            </span>
            <p className="font-editorial text-xl sm:text-2xl md:text-[1.75rem] text-white/95 leading-[1.55] font-normal italic">
              &ldquo;AI isn&apos;t here to replace us — it&apos;s here to reveal the best in us. In a world where machines learn patterns, it&apos;s our imagination, values, and curiosity that shape the future. The real power of AI lies not in its intelligence, but in the intentions of the human heart behind it.&rdquo;
            </p>
            <footer className="flex items-center justify-center gap-4 pt-2">
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#8B5CF6]" />
              <cite className="not-italic font-mono text-xs uppercase tracking-[0.22em] text-[#C4B5FD]">
                Kasak
              </cite>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#8B5CF6]" />
            </footer>
          </div>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default About;