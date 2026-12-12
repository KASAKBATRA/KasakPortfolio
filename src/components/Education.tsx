import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, Expand, X } from 'lucide-react';

interface CredentialAsset {
  title: string;
  issuer: string;
  year: string;
  highlight: string;
  image?: string;
}

const CERTIFICATIONS: CredentialAsset[] = [
  {
    title: 'Business Analytics & Data Mining with R',
    issuer: 'NPTEL · IIT',
    year: '2025',
    highlight: 'Top 2% Elite National Rank',
    image: '/cert 1.png',
  },
  {
    title: 'IBM Summer Training',
    issuer: 'IBM',
    year: '2024',
    highlight: 'Machine Learning, Deep Learning, Gen AI & IBM Cloud',
    image: '/cert 3.jpeg',
  },
  {
    title: 'EPAM Systems Scholar',
    issuer: 'EPAM Systems',
    year: '2024–25',
    highlight: 'Academic Excellence & Engineering Merit Scholarship',
  },
];

const BEYOND_WORK = [
  {
    role: 'Graphics Head',
    org: 'National Service Scheme (NSS)',
    detail: 'Led visual communication and campaign design across social impact initiatives.',
  },
  {
    role: 'Hackathon Mentor',
    org: 'Codeveda Hackathon',
    detail: 'Guided 15+ student engineering teams on ML architecture, rapid prototyping, and pitching.',
  },
  {
    role: 'Volunteer',
    org: 'Khelo India Para Games',
    detail: 'Supported operations and coordination for national para-athletics events in New Delhi.',
  },
];

export const Education: React.FC = () => {
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative py-28 sm:py-36 px-5 sm:px-10"
    >
      <div id="education" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 mb-14"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
            06 // Academic Distinction &amp; National Merit
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C728B]">
            Education · Qualifications · Leadership
          </span>
        </motion.div>

        <motion.h2
          id="achievements-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03] mb-16"
          style={{ fontSize: 'clamp(2.2rem, 4.8vw, 4rem)' }}
        >
          Credentials &amp;
          <br />
          <span className="text-[#7DD3FC]">Milestones.</span>
        </motion.h2>

        {/* Oversized Typographic Merit Pillars (Asymmetric 12-col composition) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          {/* Primary B.Tech Distinction Block (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 glass-panel rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-6"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-[#C4B5FD]">2022 – 2026 · GGSIPU</span>
              <span className="rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-3 py-0.5 text-[10px] text-[#C4B5FD]">
                Distinction
              </span>
            </div>

            <div>
              <div
                className="font-display font-extrabold tracking-tight bg-gradient-to-r from-white via-[#C4B5FD] to-[#7DD3FC] bg-clip-text text-transparent leading-none"
                style={{ fontSize: 'clamp(3.2rem, 7vw, 5.2rem)' }}
              >
                94.5%
              </div>
              <h3 className="font-display text-2xl font-bold text-white mt-4">
                B.Tech in Artificial Intelligence &amp; Data Science
              </h3>
              <p className="font-mono text-xs text-[#7DD3FC] mt-1">
                Dr. Akhilesh Das Gupta Institute of Professional Studies (GGSIPU), New Delhi
              </p>
            </div>

            <p className="text-sm text-[#A1A7BD] leading-relaxed font-light">
              Graduated with 94.5% aggregate with specialized coursework in Machine Learning, Deep Learning, Database Management Systems, Statistical Anomaly Detection, and Geospatial Analytics. Senior Secondary (CBSE Class XII: 89%, 2022) &amp; Secondary (CBSE Class X: 84%, 2020) from MotiRam Memorial Girls Senior Secondary School.
            </p>
          </motion.div>

          {/* Right Stacked National Exam Qualifications (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-8 flex-1 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#7DD3FC]">National Competitive Exam · 2026</span>
                <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Qualified
                </span>
              </div>
              <div className="mt-4">
                <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  GATE 2026 (DA)
                </div>
                <p className="font-mono text-xs text-[#C4B5FD] mt-1">
                  Data Science &amp; Artificial Intelligence · Graduate Aptitude Test in Engineering
                </p>
                <p className="text-sm text-[#A1A7BD] mt-3 leading-relaxed font-light">
                  Qualified national-level examination testing probability, statistics, linear algebra, machine learning algorithms, database warehousing, and Python programming.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.14 }}
              className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-8 flex-1 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-[#C4B5FD]">National Testing Agency (NTA)</span>
                <span className="inline-flex items-center gap-1.5 text-[#22D3EE]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Qualified
                </span>
              </div>
              <div className="mt-4">
                <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  UGC NET
                </div>
                <p className="font-mono text-xs text-[#7DD3FC] mt-1">
                  Computer Science &amp; Applications · National Eligibility
                </p>
                <p className="text-sm text-[#A1A7BD] mt-3 leading-relaxed font-light">
                  Qualified national eligibility for Assistant Professorship and Academic Research in Computer Science, validating deep pedagogical and theoretical mastery across core CS subjects.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Certifications & Real Certificate Previews + Beyond Work Leadership */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6C728B] mb-2">
              Honors &amp; Certifications
            </div>
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7DD3FC]">
                    <Award className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    <span>
                      {cert.issuer} · {cert.year}
                    </span>
                  </div>
                  <h4 className="font-editorial text-lg font-semibold text-white">
                    {cert.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#A1A7BD] font-light">{cert.highlight}</p>
                </div>

                {cert.image && (
                  <button
                    type="button"
                    onClick={() => setLightbox({ src: cert.image!, title: cert.title })}
                    className="group relative h-16 w-24 shrink-0 rounded-xl overflow-hidden border border-white/15 bg-[#080910]"
                    aria-label={`Inspect ${cert.title} certificate`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4 text-white" />
                    </span>
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Beyond Work & Community Impact */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#6C728B] mb-2">
              Leadership &amp; Community
            </div>
            <div className="glass-panel rounded-2xl p-6 sm:p-7 divide-y divide-white/10">
              {BEYOND_WORK.map((item) => (
                <div key={item.org} className="py-4 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-base font-semibold text-white">
                      {item.role}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#C4B5FD]">
                      {item.org}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A1A7BD] font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Certificate Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#080910]/90 backdrop-blur-xl p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full glass-panel rounded-2xl p-4 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C4B5FD]">
                  {lightbox.title}
                </span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close certificate preview"
                  className="rounded-full border border-white/15 p-2 text-white hover:border-[#8B5CF6]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full max-h-[70vh] object-contain rounded-xl bg-black/50"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Education;
