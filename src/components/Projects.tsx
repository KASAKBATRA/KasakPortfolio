import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  LayoutGrid,
  MapPin,
  Database,
  ShieldCheck,
  Sparkles,
  BookOpen,
} from 'lucide-react';

interface CaseStudyProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  accentColor: string;
  cardBg: string;
  problem: string;
  solution: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  href?: string;
  ctaLabel: string;
  mockupType: 'gis' | 'sql' | 'knime' | 'emotion';
}

const caseStudies: CaseStudyProject[] = [
  {
    id: 'mapmywork',
    number: '01',
    title: 'MapMyWork',
    subtitle: 'Geospatial Workforce Mapping & Regional Telemetry Platform',
    category: 'SPATIAL DATA SCIENCE · GIS',
    year: '2025',
    accentColor: '#FF5436',
    cardBg: 'from-[#FFF5F2] via-white to-[#FFFBEB]',
    problem:
      'Decision-makers lacked an intuitive way to filter and visualize regional workforce distribution and city-level labor density across Indian states.',
    solution:
      'Engineered an interactive Python & GeoPandas spatial intelligence engine with dynamic user input filters, coordinate clustering, and regional density heatmaps.',
    metrics: [
      { value: '28+', label: 'Regional Clusters' },
      { value: 'GeoPandas', label: 'Spatial Engine' },
      { value: 'Real-Time', label: 'Query Filtering' },
    ],
    tags: ['Python', 'GeoPandas', 'Pandas', 'Matplotlib', 'GIS Mapping'],
    href: 'https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-',
    ctaLabel: 'View GitHub Case Study',
    mockupType: 'gis',
  },
  {
    id: 'campushire',
    number: '02',
    title: 'CampusHire Analytics',
    subtitle: 'Automated Candidate Verification & SQL Placement Telemetry',
    category: 'RELATIONAL DATABASE · ANALYTICS',
    year: '2025',
    accentColor: '#4F46E5',
    cardBg: 'from-[#EEF2FF] via-white to-[#F0FDF4]',
    problem:
      'Manual spreadsheet screening during high-volume campus placement drives led to duplicate entries, unverified CGPA records, and slow recruiter shortlisting.',
    solution:
      'Architected a normalized SQL backend and verification dashboard that automatically validates candidate credentials, flags mismatches, and generates audit logs.',
    metrics: [
      { value: '100%', label: 'Automated Checks' },
      { value: 'SQL', label: 'Normalized Schema' },
      { value: '3.4x', label: 'Faster Shortlisting' },
    ],
    tags: ['SQL', 'Relational Schema', 'Automated Verification', 'JavaScript', 'HTML/CSS'],
    href: 'https://github.com/KASAKBATRA/CampusHire_Analytics',
    ctaLabel: 'Explore SQL Repository',
    mockupType: 'sql',
  },
  {
    id: 'cag-audit',
    number: '03',
    title: 'Remote Audit & ETL Pipelines',
    subtitle: 'Automated KNIME Validation & AWS S3 Data Lake for NREGA & GeM',
    category: 'PUBLIC SECTOR AUDIT · DATA ENGINEERING',
    year: '2026',
    accentColor: '#0D9488',
    cardBg: 'from-[#F0FDFA] via-white to-[#EEF2FF]',
    problem:
      'Public procurement and welfare datasets contain millions of rows where manual sampling misses high-sigma disbursement outliers and duplicate vendor records.',
    solution:
      'Built automated KNIME ETL workflows, REST API ingestion connectors for NREGA & GeM records, and Z-score anomaly isolation backed by AWS S3.',
    metrics: [
      { value: '2.5σ', label: 'Outlier Isolation' },
      { value: 'AWS S3', label: 'Cloud Data Lake' },
      { value: 'KNIME', label: 'Automated ETL' },
    ],
    tags: ['KNIME', 'REST APIs', 'AWS S3', 'SQL', 'Python', 'Anomaly Detection'],
    ctaLabel: 'CAG Audit Workflow',
    mockupType: 'knime',
  },
  {
    id: 'emotions-memoria',
    number: '04',
    title: 'EmotionsMemoria',
    subtitle: 'AI Emotion Detection & Sentimental Memory Capsule Web App',
    category: 'AI WEB PRODUCT · LIVE DEPLOYMENT',
    year: '2025',
    accentColor: '#E11D48',
    cardBg: 'from-[#FFF1F2] via-white to-[#F5F3FF]',
    problem:
      'Digital photo libraries store thousands of images without capturing the emotional context, sentiment spectrum, or story behind cherished moments.',
    solution:
      'Designed and deployed an interactive AI sentiment memory platform featuring an interactive emotion wheel, mood color spectrums, and downloadable memory certificates.',
    metrics: [
      { value: 'Live', label: 'Netlify Deployment' },
      { value: '8-Axis', label: 'Emotion Wheel' },
      { value: 'Instant', label: 'Memory Capsule' },
    ],
    tags: ['AI Emotion Wheel', 'React / Web', 'Interactive UI', 'Netlify'],
    href: 'https://emotionsmemoria.netlify.app/',
    ctaLabel: 'Launch Live App',
    mockupType: 'emotion',
  },
];

const Projects: React.FC = () => {
  const [viewMode, setViewMode] = useState<'deck' | 'stack'>('deck');
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [flipKey, setFlipKey] = useState<number>(0);

  const handleSelectSlide = (idx: number) => {
    const next = (idx + caseStudies.length) % caseStudies.length;
    setActiveSlide(next);
    setFlipKey((prev) => prev + 1);
  };

  const displayedProjects = viewMode === 'deck' ? [caseStudies[activeSlide]] : caseStudies;

  return (
    <section id="projects" aria-labelledby="work-heading" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header + 3D Slide Flip vs All Stack Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-xs uppercase tracking-wider text-[#FF5436] font-semibold mb-3 shadow-sm">
              <Sparkles size={12} />
              <span>01 // SELECTED CASE STUDIES</span>
            </div>
            <h2
              id="work-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#121316] tracking-[-0.03em]"
            >
              Featured{' '}
              <span className="font-serif italic font-normal text-[#FF5436]">
                work &amp; systems.
              </span>
            </h2>
          </div>

          {/* Interactive View Switcher: 3D Book/Slide Deck Flip vs Full Stack */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex p-1 rounded-full bg-white border border-black/10 shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode('deck')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  viewMode === 'deck'
                    ? 'bg-[#121316] text-white shadow-sm'
                    : 'text-[#3F3F46] hover:text-[#121316]'
                }`}
              >
                <BookOpen size={13} />
                <span>3D Slide Flip Deck</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('stack')}
                className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  viewMode === 'stack'
                    ? 'bg-[#121316] text-white shadow-sm'
                    : 'text-[#3F3F46] hover:text-[#121316]'
                }`}
              >
                <LayoutGrid size={13} />
                <span>All 4 Case Studies</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3D Slide Deck Navigation Bar (When in 3D Slide Flip Mode) */}
        {viewMode === 'deck' && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-black/[0.08] shadow-sm">
            <div className="flex flex-wrap items-center gap-1.5">
              {caseStudies.map((cs, idx) => (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => handleSelectSlide(idx)}
                  className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all ${
                    activeSlide === idx
                      ? 'bg-[#121316] text-white shadow-sm'
                      : 'bg-[#FAF8F5] text-[#3F3F46] hover:bg-[#F3EFEA]'
                  }`}
                >
                  <span className="text-[#FF5436] mr-1.5">{cs.number}</span>
                  <span>{cs.title}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelectSlide(activeSlide - 1)}
                className="w-9 h-9 rounded-xl bg-[#FAF8F5] hover:bg-[#121316] hover:text-white border border-black/10 flex items-center justify-center transition-colors"
                aria-label="Previous project slide"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="font-mono text-xs font-bold text-[#121316] px-2">
                SLIDE 0{activeSlide + 1} / 04
              </span>
              <button
                type="button"
                onClick={() => handleSelectSlide(activeSlide + 1)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF5436] hover:bg-[#121316] text-white font-mono text-xs font-semibold transition-colors"
                aria-label="Flip to next project slide"
              >
                <span>Flip Slide</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Case Study Cards */}
        <div className="space-y-8">
          {displayedProjects.map((project) => (
            <article
              key={`${project.id}-${flipKey}`}
              className="animate-framer-flip wop-card rounded-[32px] p-6 sm:p-10 bg-gradient-to-br border border-black/[0.08] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Column (6 cols): Case Study Narrative & Metrics */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
                    <span className="px-3 py-1 rounded-full bg-[#121316] text-white font-bold">
                      CASE {project.number}
                    </span>
                    <span className="text-[#3F3F46] font-semibold">{project.category}</span>
                    <span className="text-[#71717A]">· {project.year}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-[#121316] tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-[#3F3F46] mt-1">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Problem & Solution Storytelling (Poorvi / Dhiraj Case Study Style) */}
                  <div className="space-y-3 pt-1">
                    <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-black/[0.06]">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A] font-bold">
                        THE CHALLENGE
                      </div>
                      <p className="text-sm text-[#3F3F46] mt-1 leading-relaxed">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-black/[0.06]">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#FF5436] font-bold">
                        ARCHITECTED SOLUTION
                      </div>
                      <p className="text-sm text-[#121316] mt-1 leading-relaxed font-medium">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* 3 Impact Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3 rounded-2xl bg-white border border-black/[0.07] text-center"
                      >
                        <div className="font-display text-lg sm:text-xl font-extrabold text-[#121316]">
                          {m.value}
                        </div>
                        <div className="font-mono text-[10px] uppercase text-[#71717A] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tags & CTA */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#F3EFEA] text-[#3F3F46] font-mono text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121316] hover:bg-[#FF5436] text-white text-xs font-semibold transition-colors shadow-sm"
                      >
                        <span>{project.ctaLabel}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column (6 cols): Interactive Product UI Mockup Window */}
                <div className="lg:col-span-6">
                  <ProjectInteractiveMockup type={project.mockupType} title={project.title} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectInteractiveMockup: React.FC<{
  type: 'gis' | 'sql' | 'knime' | 'emotion';
  title: string;
}> = ({ type, title }) => {
  const [selectedCity, setSelectedCity] = useState<'Delhi' | 'Bengaluru' | 'Mumbai'>('Delhi');

  return (
    <div className="rounded-3xl bg-[#121316] text-white border border-black/15 shadow-2xl overflow-hidden">
      {/* Browser Window Top Chrome */}
      <div className="px-4 py-3 bg-zinc-900 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5436]" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="px-3 py-0.5 rounded-full bg-white/10 font-mono text-[10px] text-zinc-300">
          {title.toLowerCase().replace(/\s+/g, '-')}.app // live-preview
        </div>
        <span className="font-mono text-[10px] text-emerald-400">● ACTIVE</span>
      </div>

      {/* Mockup Body by Project Type */}
      {type === 'gis' && (
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-400">
              GEOPANDAS WORKFORCE CLUSTER MAP
            </span>
            <div className="flex gap-1.5">
              {(['Delhi', 'Bengaluru', 'Mumbai'] as const).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] transition-colors ${
                    selectedCity === city
                      ? 'bg-[#FF5436] text-white font-bold'
                      : 'bg-white/10 text-zinc-300 hover:bg-white/20'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Spatial Grid Visualization */}
          <div className="relative h-52 rounded-2xl bg-zinc-950 border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 50%, rgba(255,84,54,0.35), transparent 65%), linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 24px 24px, 24px 24px',
              }}
            />

            <div className="relative z-10 flex justify-between items-start">
              <div className="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur-md font-mono text-[11px]">
                <span className="text-[#FF5436] font-bold">● {selectedCity} Hub</span>
                <div className="text-zinc-300 text-[10px] mt-0.5">
                  {selectedCity === 'Delhi'
                    ? '28.6139° N, 77.2090° E · 4,820 Active Workforce'
                    : selectedCity === 'Bengaluru'
                    ? '12.9716° N, 77.5946° E · 6,150 Active Workforce'
                    : '19.0760° N, 72.8777° E · 5,390 Active Workforce'}
                </div>
              </div>
              <MapPin size={22} className="text-[#FF5436] animate-bounce" />
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-2 pt-4">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="font-mono text-[9px] text-zinc-400">DENSITY INDEX</div>
                <div className="font-display text-lg font-bold text-white">0.94</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="font-mono text-[9px] text-zinc-400">CRS LAYER</div>
                <div className="font-display text-lg font-bold text-emerald-400">EPSG:4326</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                <div className="font-mono text-[9px] text-zinc-400">STATUS</div>
                <div className="font-display text-lg font-bold text-amber-300">MAPPED</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {type === 'sql' && (
        <div className="p-6 space-y-4 font-mono text-xs">
          <div className="p-3 rounded-xl bg-zinc-950 border border-white/10 text-indigo-300">
            SELECT candidate_id, cgpa, status FROM placements WHERE verified = TRUE;
          </div>
          <div className="rounded-2xl border border-white/10 overflow-hidden">
            <div className="grid grid-cols-3 bg-white/10 px-4 py-2 text-[10px] text-zinc-300 font-bold">
              <span>CANDIDATE</span>
              <span>SCORE / BRANCH</span>
              <span>AUDIT STATUS</span>
            </div>
            <div className="divide-y divide-white/10 bg-zinc-950">
              <div className="grid grid-cols-3 px-4 py-3 items-center">
                <span className="text-white font-semibold">CAND-2041</span>
                <span className="text-zinc-300">9.45 · AI &amp; DS</span>
                <span className="text-emerald-400 font-bold">✓ VERIFIED</span>
              </div>
              <div className="grid grid-cols-3 px-4 py-3 items-center">
                <span className="text-white font-semibold">CAND-2089</span>
                <span className="text-zinc-300">9.12 · CSE</span>
                <span className="text-emerald-400 font-bold">✓ VERIFIED</span>
              </div>
              <div className="grid grid-cols-3 px-4 py-3 items-center bg-rose-500/10">
                <span className="text-white font-semibold">CAND-2104</span>
                <span className="text-zinc-300">Duplicate ID</span>
                <span className="text-[#FF5436] font-bold">⚑ FLAGGED</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {type === 'knime' && (
        <div className="p-6 space-y-4">
          <div className="font-mono text-xs text-zinc-400">
            CAG AUTOMATED ETL &amp; Z-SCORE PIPELINE
          </div>
          <div className="grid grid-cols-3 gap-3 items-center">
            <div className="p-3.5 rounded-2xl bg-zinc-950 border border-white/10 text-center space-y-1">
              <Database size={18} className="mx-auto text-indigo-400" />
              <div className="font-mono text-[10px] font-bold text-white">NREGA &amp; GeM</div>
              <div className="font-mono text-[9px] text-zinc-400">REST API Ingest</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-950 border border-[#FF5436] text-center space-y-1 shadow-[0_0_20px_rgba(255,84,54,0.25)]">
              <ShieldCheck size={18} className="mx-auto text-[#FF5436]" />
              <div className="font-mono text-[10px] font-bold text-white">KNIME 2.5σ</div>
              <div className="font-mono text-[9px] text-amber-300">Anomaly Screen</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-zinc-950 border border-white/10 text-center space-y-1">
              <Layers size={18} className="mx-auto text-emerald-400" />
              <div className="font-mono text-[10px] font-bold text-white">AWS S3 Lake</div>
              <div className="font-mono text-[9px] text-zinc-400">Audit Report</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-zinc-950 border border-white/10 font-mono text-[11px] text-emerald-400">
            [PIPELINE OK] 11,085 records validated · 14 anomalies isolated for audit review.
          </div>
        </div>
      )}

      {type === 'emotion' && (
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-zinc-400">AI SENTIMENT SPECTRUM</span>
            <span className="text-amber-300">CAPSULE #EM-2025</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { mood: 'Nostalgia', pct: '94%', color: 'bg-amber-400 text-black' },
              { mood: 'Joy', pct: '88%', color: 'bg-[#FF5436] text-white' },
              { mood: 'Serenity', pct: '76%', color: 'bg-indigo-500 text-white' },
              { mood: 'Wonder', pct: '82%', color: 'bg-emerald-400 text-black' },
            ].map((item) => (
              <div
                key={item.mood}
                className="p-3 rounded-2xl bg-zinc-950 border border-white/10 text-center space-y-1.5"
              >
                <span className={`inline-block px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${item.color}`}>
                  {item.pct}
                </span>
                <div className="font-display text-sm font-bold text-white">{item.mood}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;