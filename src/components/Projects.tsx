import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import MagneticButton from './MagneticButton';

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  organization: string;
  timeline: string;
  headline: string;
  challenge: string;
  outcome: string;
  metrics: { val: string; label: string }[];
  tags: string[];
  image: string;
  gallery?: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudyRoute?: string;
  accentGlow: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'cag-audit',
    number: '01',
    title: 'CAG Remote Audit & Anomaly Engine',
    organization: 'Office of the Comptroller & Auditor General of India (CAG)',
    timeline: '2026 · Public Sector Data Engineering',
    headline:
      'Transforming manual spreadsheet audit sampling into an automated KNIME, REST API & AWS S3 anomaly detection pipeline.',
    challenge:
      'Millions of public procurement (GeM) and rural employment (NREGA) records required continuous validation to isolate duplicate vendor IDs and high-sigma disbursement outliers.',
    outcome:
      'Engineered automated KNIME ETL workflows, REST API data connectors, and Z-score (>2.5σ) statistical screening pipelines integrated with AWS S3.',
    metrics: [
      { val: '11,085+', label: 'Records Reconciled' },
      { val: '2.5σ', label: 'Z-Score Threshold' },
      { val: 'AWS S3', label: 'Cloud Data Lake' },
    ],
    tags: ['KNIME', 'SQL', 'Python', 'REST APIs', 'AWS S3', 'NREGA & GeM'],
    image: '/projects/audit-analytics.svg',
    accentGlow: 'rgba(139, 92, 246, 0.28)',
  },
  {
    id: 'mapmywork',
    number: '02',
    title: 'MapMyWork — Geospatial Workforce Intelligence',
    organization: 'Spatial Data Science · Open Source',
    timeline: '2025 · Python & GeoPandas',
    headline:
      'Interactive geospatial mapping platform visualizing regional workforce distribution and city-level labor clustering across India.',
    challenge:
      'Static tables made it difficult to spot regional labor shortages, multi-city workforce density, and coordinate-level spatial patterns.',
    outcome:
      'Built a Python & GeoPandas GIS engine with dynamic user-input filtering, coordinate clustering, and interactive city pin telemetry.',
    metrics: [
      { val: '28+', label: 'Spatial Clusters' },
      { val: 'EPSG:4326', label: 'GeoPandas CRS' },
      { val: 'Real-Time', label: 'User Input Filter' },
    ],
    tags: ['Python', 'GeoPandas', 'Pandas', 'Matplotlib', 'GIS Spatial Mapping'],
    image: '/projects/mapmywork.svg',
    githubUrl: 'https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-',
    accentGlow: 'rgba(125, 211, 252, 0.24)',
  },
  {
    id: 'campushire',
    number: '03',
    title: 'CampusHire Analytics — SQL Verification Tool',
    organization: 'Placement Telemetry System',
    timeline: '2025 · Relational SQL & Web',
    headline:
      'Replacing an error-prone manual placement spreadsheet workflow with a normalized SQL candidate verification platform.',
    challenge:
      'Recruiters and placement cells struggled with duplicate student profiles, unverified CGPA entries, and slow eligibility filtering.',
    outcome:
      'Designed a relational SQL database and verification interface that automatically checks candidate credentials and generates audit trails.',
    metrics: [
      { val: '100%', label: 'Automated Checks' },
      { val: '3.4x', label: 'Faster Shortlisting' },
      { val: 'SQL', label: 'Normalized Schema' },
    ],
    tags: ['SQL', 'Relational Database', 'Automated Verification', 'JavaScript'],
    image: '/campushire-hero.png',
    gallery: [
      '/campushire-hero.png',
      '/campushire-dashboard.png',
      '/campushire-analytics.png',
      '/campushire-verification.png',
    ],
    githubUrl: 'https://github.com/KASAKBATRA/CampusHire_Analytics',
    caseStudyRoute: '/campushire',
    accentGlow: 'rgba(34, 211, 238, 0.22)',
  },
  {
    id: 'emotions-memoria',
    number: '04',
    title: 'EmotionsMemoria — Solo AI Memory Capsule App',
    organization: 'Solo AI Web Product · Live on Netlify',
    timeline: '2025 · AI Sentiment & Interactive UI',
    headline:
      'Solo-built interactive AI web application transforming personal photographs into emotion-tagged digital memory capsules.',
    challenge:
      'Standard photo galleries store pixels without preserving the emotional sentiment spectrum or narrative behind a memory.',
    outcome:
      'Shipped a live web application featuring an 8-axis AI emotion detection wheel, sentiment color mapping, and downloadable memory certificates.',
    metrics: [
      { val: 'Live', label: 'Netlify Production' },
      { val: '8-Axis', label: 'AI Emotion Wheel' },
      { val: '0 → 1', label: 'Solo Shipped MVP' },
    ],
    tags: ['AI Emotion Wheel', 'React / Web', 'Interactive Prototype', 'Netlify'],
    image: '/projects/emotionsmemoria.svg',
    liveUrl: 'https://emotionsmemoria.netlify.app/',
    accentGlow: 'rgba(196, 181, 253, 0.24)',
  },
];

interface TiltStageProps {
  children: React.ReactNode;
  glowColor: string;
  className?: string;
}

const TiltStage: React.FC<TiltStageProps> = ({ children, glowColor, className = '' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
      hovered: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: '1200px' }}
      className={className}
    >
      <div
        className="relative h-full w-full glass-panel rounded-3xl overflow-hidden transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
          borderColor: tilt.hovered ? 'rgba(139, 92, 246, 0.42)' : 'rgba(255, 255, 255, 0.08)',
        }}
      >
        {/* Dynamic pointer-tracking atmospheric spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(520px circle at ${tilt.mx}% ${tilt.my}%, ${glowColor}, transparent 65%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [campusImgIdx, setCampusImgIdx] = useState(0);

  const featured = PROJECTS[0];
  const mapProject = PROJECTS[1];
  const campusProject = PROJECTS[2];
  const emotionProject = PROJECTS[3];

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-28 sm:py-36 px-5 sm:px-10"
    >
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
            03 // Selected Works — Visual Showcase
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C728B]">
            04 Production &amp; Research Systems
          </span>
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <motion.h2
            id="projects-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold tracking-[-0.03em] text-white leading-[1.02]"
            style={{ fontSize: 'clamp(2.3rem, 5vw, 4.1rem)' }}
          >
            Engineered Systems
            <br />
            <span className="text-[#C4B5FD]">&amp; Case Studies.</span>
          </motion.h2>
          <p className="max-w-md text-sm sm:text-base text-[#A1A7BD] leading-[1.7] font-light">
            Each system pairs quantitative rigor with interactive clarity — from national public-sector audit engines to geospatial mapping and solo AI web products.
          </p>
        </div>

        {/* ============================================================
            COMPOSITION 01 — MONUMENTAL HERO SHOWCASE (CAG AUDIT ENGINE)
           ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <TiltStage glowColor={featured.accentGlow}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 p-6 sm:p-10 lg:p-12 items-center relative z-10">
              {/* Left Narrative (6 cols) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span className="text-[#8B5CF6] font-semibold">Case {featured.number}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[#7DD3FC]">{featured.timeline}</span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.08]">
                  {featured.title}
                </h3>

                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#C4B5FD]">
                  {featured.organization}
                </p>

                <p className="text-base text-[#D7DBE8] leading-relaxed font-light">
                  {featured.headline}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="border-l border-[#8B5CF6]/50 pl-4 space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4B5FD]">
                      Challenge
                    </div>
                    <p className="text-xs sm:text-sm text-[#A1A7BD] leading-relaxed">
                      {featured.challenge}
                    </p>
                  </div>
                  <div className="border-l border-[#7DD3FC]/50 pl-4 space-y-1">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7DD3FC]">
                      Outcome
                    </div>
                    <p className="text-xs sm:text-sm text-[#D7DBE8] leading-relaxed">
                      {featured.outcome}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-5">
                  {featured.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-xl sm:text-2xl font-bold text-white">
                        {m.val}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6C728B] mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#A1A7BD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Visual Stage (6 cols) */}
              <div className="lg:col-span-6 group">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B0D18] p-3 sm:p-4">
                  <div className="overflow-hidden rounded-xl bg-[#080910]">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      loading="lazy"
                      className="w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6C728B]">
                    <span className="inline-flex items-center gap-1.5 text-[#7DD3FC]">
                      <Sparkles className="w-3 h-3" />
                      Remote Audit Architecture
                    </span>
                    <span>KNIME · SQL · AWS S3</span>
                  </div>
                </div>
              </div>
            </div>
          </TiltStage>
        </motion.div>

        {/* ============================================================
            COMPOSITION 02 & 03 — ASYMMETRIC 7 / 5 EDITORIAL SPLIT
           ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-10 items-stretch">
          {/* Project 03: CampusHire Analytics (7 cols, real interactive screenshots!) */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <TiltStage glowColor={campusProject.accentGlow} className="h-full">
              <div className="flex flex-col justify-between h-full p-6 sm:p-9 space-y-6 relative z-10">
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-[#22D3EE]">Case {campusProject.number} · {campusProject.organization}</span>
                    <span className="text-[#6C728B]">{campusProject.timeline}</span>
                  </div>

                  {/* Real CampusHire Screenshot Stage */}
                  <div className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#080910]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={campusProject.gallery?.[campusImgIdx] || campusProject.image}
                        alt={campusProject.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>

                    {/* Interactive Screenshot Switcher Bar */}
                    {campusProject.gallery && (
                      <div className="flex items-center justify-between gap-2 bg-[#080910]/90 backdrop-blur-md border-t border-white/10 px-4 py-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A7BD]">
                          Preview {campusImgIdx + 1} / {campusProject.gallery.length}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {['Hero', 'Dashboard', 'Analytics', 'Verify'].map((lbl, idx) => (
                            <button
                              key={lbl}
                              type="button"
                              onClick={() => setCampusImgIdx(idx)}
                              className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                                campusImgIdx === idx
                                  ? 'bg-[#8B5CF6] text-white'
                                  : 'bg-white/[0.05] text-[#A1A7BD] hover:text-white'
                              }`}
                            >
                              {lbl}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight pt-2">
                    {campusProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A1A7BD] leading-relaxed font-light">
                    {campusProject.headline} {campusProject.outcome}
                  </p>
                </div>

                <div className="space-y-5 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {campusProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#A1A7BD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex items-center gap-6">
                      {campusProject.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <span className="font-display text-lg font-bold text-white">{m.val}</span>
                          <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-[#6C728B]">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {campusProject.caseStudyRoute && (
                        <Link
                          to={campusProject.caseStudyRoute}
                          className="editorial-link font-mono text-xs uppercase tracking-[0.16em] text-[#7DD3FC] hover:text-white"
                        >
                          Case Study
                          <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      )}
                      {campusProject.githubUrl && (
                        <MagneticButton
                          href={campusProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#8B5CF6] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source</span>
                        </MagneticButton>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </TiltStage>
          </motion.div>

          {/* Project 02: MapMyWork (5 cols, vertical editorial composition) */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:mt-10"
          >
            <TiltStage glowColor={mapProject.accentGlow} className="h-full">
              <div className="flex flex-col justify-between h-full p-6 sm:p-8 space-y-6 relative z-10">
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-[#7DD3FC]">Case {mapProject.number}</span>
                    <span className="text-[#6C728B]">{mapProject.timeline}</span>
                  </div>

                  <div className="group rounded-2xl overflow-hidden border border-white/10 bg-[#080910] p-3">
                    <img
                      src={mapProject.image}
                      alt={mapProject.title}
                      loading="lazy"
                      className="w-full h-auto object-contain rounded-lg transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    {mapProject.title}
                  </h3>

                  <p className="text-sm text-[#A1A7BD] leading-relaxed font-light">
                    {mapProject.headline}
                  </p>

                  <p className="text-xs sm:text-sm text-[#D7DBE8]/90 leading-relaxed border-l border-[#7DD3FC]/40 pl-3.5">
                    {mapProject.outcome}
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="grid grid-cols-3 gap-2 border-y border-white/10 py-3.5">
                    {mapProject.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-display text-base font-bold text-white">{m.val}</div>
                        <div className="font-mono text-[9px] uppercase tracking-wider text-[#6C728B]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {mapProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#A1A7BD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {mapProject.githubUrl && (
                    <MagneticButton
                      href={mapProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#7DD3FC] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 text-[#7DD3FC]" />
                      <span>Open Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </MagneticButton>
                  )}
                </div>
              </div>
            </TiltStage>
          </motion.div>
        </div>

        {/* ============================================================
            COMPOSITION 04 — OFFSET WIDE CLOSING SHOWCASE (EMOTIONSMEMORIA)
           ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:ml-14"
        >
          <TiltStage glowColor={emotionProject.accentGlow}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center relative z-10">
              <div className="lg:col-span-5 group order-2 lg:order-1">
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#080910] p-3">
                  <img
                    src={emotionProject.image}
                    alt={emotionProject.title}
                    loading="lazy"
                    className="w-full h-auto object-contain rounded-lg transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 order-1 lg:order-2">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <span className="text-[#C4B5FD]">Case {emotionProject.number}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[#7DD3FC]">{emotionProject.organization}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {emotionProject.title}
                </h3>

                <p className="text-sm sm:text-base text-[#D7DBE8] leading-relaxed font-light">
                  {emotionProject.headline} {emotionProject.outcome}
                </p>

                <div className="flex flex-wrap items-center gap-6 border-y border-white/10 py-4">
                  {emotionProject.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-lg font-bold text-white">{m.val}</div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#6C728B]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {emotionProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#A1A7BD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {emotionProject.liveUrl && (
                    <MagneticButton
                      href={emotionProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] px-6 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white font-semibold transition-colors shadow-[0_0_32px_-8px_rgba(139,92,246,0.8)]"
                    >
                      <span>Launch Live App</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </MagneticButton>
                  )}
                </div>
              </div>
            </div>
          </TiltStage>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;