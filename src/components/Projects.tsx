import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  LayoutGrid,
  MapPin,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { PersonaType } from '../pages/HomePage';

interface ProjectsProps {
  inspectMode?: boolean;
  activePersona?: PersonaType;
}

interface CaseStudyArtboard {
  id: string;
  componentName: string;
  number: string;
  title: string;
  organization: string;
  timeline: string;
  headline: string;
  challenge: string;
  outcome: string;
  metrics: { val: string; label: string }[];
  tags: string[];
  href?: string;
  ctaLabel: string;
  mockup: 'cag' | 'gis' | 'sql' | 'emotion';
}

const ARTBOARDS: CaseStudyArtboard[] = [
  {
    id: 'cag-audit',
    componentName: '❖ Case_Study_01 / CAG_Remote_Audit_Pipeline',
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
    ctaLabel: 'Inspect Audit Workflow',
    mockup: 'cag',
  },
  {
    id: 'mapmywork',
    componentName: '❖ Case_Study_02 / MapMyWork_GIS_Platform',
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
    href: 'https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-',
    ctaLabel: 'Open GitHub Repository',
    mockup: 'gis',
  },
  {
    id: 'campushire',
    componentName: '❖ Case_Study_03 / CampusHire_SQL_Verification',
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
    href: 'https://github.com/KASAKBATRA/CampusHire_Analytics',
    ctaLabel: 'Open GitHub Repository',
    mockup: 'sql',
  },
  {
    id: 'emotions-memoria',
    componentName: '❖ Case_Study_04 / EmotionsMemoria_AI_App',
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
    href: 'https://emotionsmemoria.netlify.app/',
    ctaLabel: 'Launch Live Web App',
    mockup: 'emotion',
  },
];

const Projects: React.FC<ProjectsProps> = ({ inspectMode = true }) => {
  const [mode, setMode] = useState<'all' | 'prototype'>('all');
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleBoards = mode === 'prototype' ? [ARTBOARDS[activeSlide]] : ARTBOARDS;

  return (
    <section id="projects" aria-labelledby="case-studies-heading" className="relative">
      {/* Figma Section Header Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-[#9747FF] font-bold">
            <span>Section 02 // Featured_Case_Studies</span>
            <span className="px-2 py-0.5 rounded bg-[#9747FF]/10 text-[#9747FF] text-[10px]">
              4 Master Components
            </span>
          </div>
          <h2
            id="case-studies-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight mt-1"
          >
            Selected Case Studies &amp; Systems
          </h2>
        </div>

        {/* Canvas View Mode Switcher: All Artboards vs Prototype Slide Deck */}
        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 bg-white border border-[#E5E5EA] font-mono text-xs">
            <button
              type="button"
              onClick={() => setMode('all')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                mode === 'all'
                  ? 'bg-[#1E1E1E] text-white font-bold'
                  : 'text-[#4A4A4F] hover:text-[#1E1E1E]'
              }`}
            >
              <LayoutGrid size={13} />
              <span>All Artboards (4)</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('prototype')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                mode === 'prototype'
                  ? 'bg-[#9747FF] text-white font-bold'
                  : 'text-[#4A4A4F] hover:text-[#1E1E1E]'
              }`}
            >
              <Play size={12} className="fill-current" />
              <span>Prototype Slide Flip</span>
            </button>
          </div>
        </div>
      </div>

      {/* Prototype Slide Deck Controls (when in Prototype Slide Flip mode) */}
      {mode === 'prototype' && (
        <div className="mb-6 p-3 bg-[#1E1E1E] text-white flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {ARTBOARDS.map((ab, idx) => (
              <button
                key={ab.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`px-3 py-1 rounded transition-colors ${
                  activeSlide === idx
                    ? 'bg-[#9747FF] text-white font-bold'
                    : 'bg-[#2C2C2C] text-zinc-300 hover:text-white'
                }`}
              >
                {ab.number} · {ab.title.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveSlide((prev) => (prev - 1 + ARTBOARDS.length) % ARTBOARDS.length)
              }
              className="p-1.5 rounded bg-[#2C2C2C] hover:bg-[#0D99FF] text-white"
              aria-label="Previous artboard slide"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="px-2 text-zinc-300">
              FRAME 0{activeSlide + 1} / 04
            </span>
            <button
              type="button"
              onClick={() => setActiveSlide((prev) => (prev + 1) % ARTBOARDS.length)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#0D99FF] hover:bg-[#0B84E0] text-white font-bold"
              aria-label="Next artboard slide"
            >
              <span>Next Frame</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Case Study Figma Component Artboards */}
      <div className="space-y-10">
        {visibleBoards.map((board) => (
          <div key={board.id} className="relative">
            {/* Top Figma Purple Component Title Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-xs">
              <span className="text-[#9747FF] font-bold">{board.componentName}</span>
              <span className="text-[#75757A] text-[11px]">{board.timeline}</span>
            </div>

            <article
              className={`relative bg-white p-6 sm:p-9 shadow-[0_14px_40px_rgba(0,0,0,0.05)] transition-all ${
                inspectMode
                  ? 'figma-component-box'
                  : 'border border-[#E5E5EA] hover:border-[#9747FF]'
              }`}
            >
              {inspectMode && (
                <>
                  <span className="figma-handle-purple -top-1.5 -left-1.5" aria-hidden="true" />
                  <span className="figma-handle-purple -top-1.5 -right-1.5" aria-hidden="true" />
                  <span className="figma-handle-purple -bottom-1.5 -left-1.5" aria-hidden="true" />
                  <span className="figma-handle-purple -bottom-1.5 -right-1.5" aria-hidden="true" />
                </>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Column (7 cols): Case Study Breakdown */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#F5F5F7] border border-[#E5E5EA] font-mono text-xs text-[#1E1E1E] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#9747FF]" />
                    <span>{board.organization}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight">
                      {board.title}
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-[#4A4A4F] mt-2 leading-relaxed">
                      {board.headline}
                    </p>
                  </div>

                  {/* Problem -> Outcome Specs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="p-4 bg-[#F5F5F7] border border-[#E5E5EA]">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#F24822] font-bold">
                        01 // PROBLEM STATEMENT
                      </div>
                      <p className="text-xs sm:text-sm text-[#4A4A4F] mt-1.5 leading-relaxed">
                        {board.challenge}
                      </p>
                    </div>

                    <div className="p-4 bg-[#F5F5F7] border border-[#E5E5EA]">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#14AE5C] font-bold">
                        02 // SYSTEM OUTCOME
                      </div>
                      <p className="text-xs sm:text-sm text-[#1E1E1E] mt-1.5 leading-relaxed font-medium">
                        {board.outcome}
                      </p>
                    </div>
                  </div>

                  {/* Quantified Impact Tokens */}
                  <div className="grid grid-cols-3 gap-3">
                    {board.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3 bg-white border border-[#E5E5EA] text-center"
                      >
                        <div className="font-display text-lg sm:text-2xl font-extrabold text-[#1E1E1E]">
                          {m.val}
                        </div>
                        <div className="font-mono text-[10px] uppercase text-[#75757A] mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Stack Tokens & Link */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {board.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-[#F5F5F7] border border-[#E5E5EA] font-mono text-[11px] text-[#1E1E1E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {board.href && (
                      <a
                        href={board.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1E1E1E] hover:bg-[#0D99FF] text-white font-mono text-xs uppercase tracking-wider font-bold transition-colors"
                      >
                        <span>{board.ctaLabel}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column (5 cols): Interactive Artboard Preview Canvas */}
                <div className="lg:col-span-5">
                  <ArtboardInteractivePreview type={board.mockup} title={board.title} />
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
};

const ArtboardInteractivePreview: React.FC<{
  type: 'cag' | 'gis' | 'sql' | 'emotion';
  title: string;
}> = ({ type, title }) => {
  const [city, setCity] = useState<'Delhi' | 'Bengaluru' | 'Mumbai'>('Delhi');

  return (
    <div className="bg-[#1E1E1E] text-white border border-[#2C2C2C] p-5 space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-[11px]">
        <span className="text-[#0D99FF] font-bold">▸ Prototype_Preview</span>
        <span className="text-zinc-400 truncate max-w-[180px]">{title}</span>
      </div>

      {type === 'cag' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
            <span>FIG. 1 — Z-SCORE ANOMALY ENGINE</span>
            <span className="text-[#FFCD29] font-bold">LIMIT &gt; 2.5σ</span>
          </div>

          <div className="h-36 flex items-end justify-between gap-2 pt-4 px-2 bg-[#141414] border border-white/10 p-3">
            {[
              { id: 'B01', h: 35, lbl: '1.1σ', out: false },
              { id: 'B02', h: 45, lbl: '1.3σ', out: false },
              { id: 'B03', h: 30, lbl: '0.9σ', out: false },
              { id: 'B04', h: 50, lbl: '1.5σ', out: false },
              { id: 'B05', h: 92, lbl: '3.8σ', out: true },
              { id: 'B06', h: 40, lbl: '1.2σ', out: false },
            ].map((b) => (
              <div key={b.id} className="flex-1 h-full flex flex-col justify-end items-center">
                <span
                  className={`font-mono text-[9px] mb-1 px-1 ${
                    b.out ? 'bg-[#F24822] text-white font-bold' : 'text-zinc-400'
                  }`}
                >
                  {b.lbl}
                </span>
                <div
                  className={`w-full ${
                    b.out ? 'bg-[#FFCD29] border border-[#F24822]' : 'bg-[#0D99FF]/70'
                  }`}
                  style={{ height: `${b.h}%` }}
                />
                <span className="font-mono text-[9px] text-zinc-400 mt-1">{b.id}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
            <div className="p-2 bg-[#2C2C2C] text-center">
              <Database size={13} className="mx-auto text-[#0D99FF] mb-1" />
              <div>NREGA / GeM</div>
            </div>
            <div className="p-2 bg-[#2C2C2C] text-center border border-[#F24822]">
              <ShieldCheck size={13} className="mx-auto text-[#F24822] mb-1" />
              <div>KNIME 2.5σ</div>
            </div>
            <div className="p-2 bg-[#2C2C2C] text-center">
              <Layers size={13} className="mx-auto text-[#14AE5C] mb-1" />
              <div>AWS S3 Lake</div>
            </div>
          </div>
        </div>
      )}

      {type === 'gis' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-zinc-400">CITY CLUSTER FILTER:</span>
            <div className="flex gap-1">
              {(['Delhi', 'Bengaluru', 'Mumbai'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={`px-2 py-0.5 font-mono text-[10px] ${
                    city === c ? 'bg-[#0D99FF] text-white font-bold' : 'bg-[#2C2C2C] text-zinc-300'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 bg-[#141414] border border-white/10 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#14AE5C] font-bold">● {city} Spatial Node</span>
              <MapPin size={16} className="text-[#F24822]" />
            </div>
            <div className="text-zinc-300 text-[11px]">
              {city === 'Delhi'
                ? 'Lat 28.6139° N, Lon 77.2090° E · 4,820 Mapped Workers'
                : city === 'Bengaluru'
                ? 'Lat 12.9716° N, Lon 77.5946° E · 6,150 Mapped Workers'
                : 'Lat 19.0760° N, Lon 72.8777° E · 5,390 Mapped Workers'}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[10px]">
              <div>CRS: EPSG:4326</div>
              <div className="text-[#0D99FF]">ENGINE: GeoPandas</div>
            </div>
          </div>
        </div>
      )}

      {type === 'sql' && (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-2.5 bg-[#141414] border border-white/10 text-[#0D99FF] text-[11px]">
            SELECT id, cgpa, status FROM candidates WHERE verified = 1;
          </div>
          <div className="divide-y divide-white/10 bg-[#141414] border border-white/10 text-[11px]">
            <div className="flex justify-between px-3 py-2">
              <span>CAND-2041 (AI &amp; DS)</span>
              <span className="text-[#14AE5C] font-bold">✓ 9.45 VERIFIED</span>
            </div>
            <div className="flex justify-between px-3 py-2">
              <span>CAND-2089 (CSE)</span>
              <span className="text-[#14AE5C] font-bold">✓ 9.12 VERIFIED</span>
            </div>
            <div className="flex justify-between px-3 py-2 bg-[#F24822]/15">
              <span>CAND-2104 (Duplicate)</span>
              <span className="text-[#F24822] font-bold">⚑ FLAGGED</span>
            </div>
          </div>
        </div>
      )}

      {type === 'emotion' && (
        <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
          {[
            { label: 'Nostalgia', val: '94%', color: 'border-[#FFCD29] text-[#FFCD29]' },
            { label: 'Joy', val: '88%', color: 'border-[#F24822] text-[#F24822]' },
            { label: 'Serenity', val: '79%', color: 'border-[#0D99FF] text-[#0D99FF]' },
            { label: 'Wonder', val: '85%', color: 'border-[#14AE5C] text-[#14AE5C]' },
          ].map((e) => (
            <div key={e.label} className={`p-3 bg-[#141414] border ${e.color}`}>
              <div className="text-lg font-bold">{e.val}</div>
              <div className="text-zinc-300 text-[11px]">{e.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;