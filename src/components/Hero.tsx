import React, { useState, useEffect } from 'react';
import {
  ArrowDownRight,
  Download,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Database,
  Award,
} from 'lucide-react';
import { PersonaType } from '../pages/HomePage';

interface HeroProps {
  activePersona?: PersonaType;
  onSelectPersona?: (p: PersonaType) => void;
  inspectMode?: boolean;
}

const GREETINGS = [
  'Hello',
  'नमस्कार',
  'Hola',
  '你好',
  'سلام',
  'Bonjour',
];

const PERSONA_BANNERS: Record<
  PersonaType,
  { badge: string; color: string; summary: string }
> = {
  all: {
    badge: '✦ Editing Hero_Section · Auto Layout',
    color: 'bg-[#0D99FF] text-white',
    summary:
      'Click any floating cursor below (Recruiter, CAG Audit Lead, ML Researcher, or Developer) to inspect Kasak’s portfolio from your perspective!',
  },
  recruiter: {
    badge: '🟠 Recruiter Cursor Active — Reviewing Qualifications & Impact',
    color: 'bg-[#F24822] text-white',
    summary:
      'Quick Recruiter Snapshot: B.Tech AI & Data Science (94.5% Aggregate, 2026) · Qualified GATE 2026 (DA) & UGC NET (CS) · Young Professional @ CAG of India · Published Author ("Hello AI").',
  },
  audit_lead: {
    badge: '🟢 Audit Lead Cursor Active — Inspecting CAG Telemetry & ETL Numbers',
    color: 'bg-[#14AE5C] text-white',
    summary:
      'Audit Engineering Snapshot: Automated KNIME validation workflows, 2.5σ Z-score anomaly isolation, REST API connectors for NREGA & GeM procurement records, and AWS S3 data lake integration.',
  },
  researcher: {
    badge: '🟣 ML Researcher Cursor Active — Reading Book & Publications',
    color: 'bg-[#9747FF] text-white',
    summary:
      'Research Snapshot: Authored textbook "Hello AI: A Friendly Introduction to Machine Learning" (Eliva Press, ISBN 9999331718) + 3 peer-reviewed papers in IJEDR, IJPREMS, and NCBISF’24.',
  },
  developer: {
    badge: '🔵 Developer Cursor Active — Inspecting Code & Data Architecture',
    color: 'bg-[#0D99FF] text-white',
    summary:
      'Tech Stack Snapshot: Python, SQL, GeoPandas, KNIME, Scikit-learn, OpenCV, AWS S3, REST APIs, and MySQL across production geospatial & audit applications.',
  },
};

const Hero: React.FC<HeroProps> = ({
  activePersona = 'all',
  onSelectPersona,
  inspectMode = true,
}) => {
  const [greetingIdx, setGreetingIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setGreetingIdx((prev) => (prev + 1) % GREETINGS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const currentBanner = PERSONA_BANNERS[activePersona];

  return (
    <section id="hero" aria-label="Hero Canvas Frame" className="relative pt-2">
      {/* Top Figma Frame Label & Dimensions (Just like Dhiraj Chouhan's hero!) */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-xs">
        <div className="flex items-center gap-2 text-[#0D99FF] font-bold">
          <span>Frame 01 // Hero_Section</span>
          <span className="px-2 py-0.5 rounded bg-[#0D99FF]/10 text-[#0D99FF] text-[10px]">
            Auto Layout · Vertical
          </span>
        </div>
        <div className="text-[#75757A] text-[11px]">
          X: 0 · Y: 0 · W: 1120px · H: Hug
        </div>
      </div>

      {/* Main Figma Selection Bounding Box with 4 Corner Resize Handles */}
      <div
        className={`relative bg-white rounded-none sm:rounded-sm p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] ${
          inspectMode ? 'figma-selection-box' : 'border border-[#E5E5EA]'
        }`}
      >
        {/* 4 Corner Figma Resize Square Handles */}
        {inspectMode && (
          <>
            <span className="figma-handle -top-1.5 -left-1.5" aria-hidden="true" />
            <span className="figma-handle -top-1.5 -right-1.5" aria-hidden="true" />
            <span className="figma-handle -bottom-1.5 -left-1.5" aria-hidden="true" />
            <span className="figma-handle -bottom-1.5 -right-1.5" aria-hidden="true" />
          </>
        )}

        {/* Floating Multiplayer Cursor 1 (Top Right — "Editing the hero") */}
        <button
          type="button"
          onClick={() => onSelectPersona?.('all')}
          className="animate-cursor-a hidden md:inline-flex items-center gap-1.5 absolute top-5 right-6 z-20 group focus:outline-none"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="-mt-3">
            <path d="M1 1L6.5 14.5L9 9L14.5 6.5L1 1Z" fill="#0D99FF" stroke="white" strokeWidth="1.5" />
          </svg>
          <span className="px-2.5 py-1 rounded-full rounded-tl-none bg-[#0D99FF] text-white font-mono text-[11px] font-bold shadow-md">
            Kasak · Editing the hero
          </span>
        </button>

        {/* Multilingual Looping Greeting (Dhiraj Chouhan's Exact Signature: "Hello, Hola, 你好, سلام, नमस्कार! I'm...") */}
        <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-medium text-[#4A4A4F] mb-5">
          <span className="px-3 py-1 rounded-md bg-[#F5F5F7] border border-[#E5E5EA] font-mono text-xs text-[#1E1E1E]">
            Hello, Hola, 你好, سلام, नमस्कार! 👋
          </span>
          <span className="font-mono text-xs text-[#0D99FF] font-bold">
            [{GREETINGS[greetingIdx]}!]
          </span>
          <span>I&apos;m <strong className="text-[#1E1E1E]">Kasak Batra</strong></span>
        </div>

        {/* Big Hero Value Proposition Headline */}
        <div className="max-w-4xl space-y-5">
          <h1
            className="font-display font-extrabold text-[#1E1E1E] tracking-[-0.035em] leading-[1.08]"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4.1rem)' }}
          >
            Turning messy data into{' '}
            <span className="relative inline-block px-2.5 py-0.5 bg-[#0D99FF]/10 border border-dashed border-[#0D99FF] text-[#0D99FF]">
              audit-ready insight
            </span>{' '}
            — scaling from{' '}
            <span className="underline decoration-[#14AE5C] decoration-4 underline-offset-4">
              0 → 11,000+ public records
            </span>{' '}
            audited at CAG of India.
          </h1>

          <p className="text-base sm:text-lg text-[#4A4A4F] max-w-3xl leading-relaxed">
            AI &amp; Data Science specialist (<strong className="text-[#1E1E1E]">94.5% B.Tech aggregate</strong>) working as a{' '}
            <strong className="text-[#1E1E1E]">Young Professional in Data Analytics</strong> at the{' '}
            <strong className="text-[#1E1E1E]">Office of the Comptroller &amp; Auditor General of India (CAG)</strong>. I specialize in automated KNIME &amp; SQL validation systems, geospatial intelligence, and teaching machine learning as the published author of{' '}
            <strong className="text-[#1E1E1E]">&ldquo;Hello AI&rdquo;</strong>.
          </p>
        </div>

        {/* Interactive Multiplayer Persona Cursor Bar (Dhiraj Chouhan's Famous Interactive Prompts!) */}
        <div className="mt-8 pt-6 border-t border-dashed border-[#E5E5EA]">
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#75757A] mb-3 flex items-center gap-2">
            <span>Multiplayer Canvas Perspectives — Click a cursor to inspect:</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {[
              {
                id: 'recruiter' as PersonaType,
                label: 'Recruiter checking GATE 2026 & 94.5% B.Tech',
                color: 'bg-[#F24822] border-[#F24822]',
                fill: '#F24822',
              },
              {
                id: 'audit_lead' as PersonaType,
                label: 'Audit Lead checking CAG & KNIME numbers',
                color: 'bg-[#14AE5C] border-[#14AE5C]',
                fill: '#14AE5C',
              },
              {
                id: 'researcher' as PersonaType,
                label: 'Researcher reading "Hello AI" & 3 papers',
                color: 'bg-[#9747FF] border-[#9747FF]',
                fill: '#9747FF',
              },
              {
                id: 'developer' as PersonaType,
                label: 'Developer inspecting Python, SQL & GIS code',
                color: 'bg-[#0D99FF] border-[#0D99FF]',
                fill: '#0D99FF',
              },
            ].map((cursor) => {
              const isSelected = activePersona === cursor.id;
              return (
                <button
                  key={cursor.id}
                  type="button"
                  onClick={() =>
                    onSelectPersona?.(isSelected ? 'all' : cursor.id)
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full rounded-tl-none font-mono text-xs font-semibold transition-all shadow-sm ${
                    isSelected
                      ? `${cursor.color} text-white scale-105 shadow-md`
                      : 'bg-[#F5F5F7] hover:bg-white text-[#1E1E1E] border border-[#E5E5EA]'
                  }`}
                >
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M1 1L6.5 14.5L9 9L14.5 6.5L1 1Z"
                      fill={isSelected ? '#FFFFFF' : cursor.fill}
                    />
                  </svg>
                  <span>{cursor.label}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Persona Callout Box */}
          <div className="mt-4 p-4 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <span
                className={`inline-block px-2 py-0.5 rounded font-mono text-[10px] font-bold ${currentBanner.color}`}
              >
                {currentBanner.badge}
              </span>
              <p className="text-sm text-[#1E1E1E] font-medium leading-relaxed">
                {currentBanner.summary}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Component Stat Tokens inside the Hero Frame */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              prop: 'token.role',
              val: 'CAG of India',
              sub: 'Young Professional (Data Analytics)',
              icon: <Database size={14} className="text-[#0D99FF]" />,
            },
            {
              prop: 'token.btech',
              val: '94.5% Score',
              sub: 'B.Tech AI & Data Science (2026)',
              icon: <Sparkles size={14} className="text-[#14AE5C]" />,
            },
            {
              prop: 'token.exams',
              val: 'GATE & NET',
              sub: 'GATE 2026 (DA) + UGC NET (CS)',
              icon: <Award size={14} className="text-[#F24822]" />,
            },
            {
              prop: 'token.research',
              val: '1 Book + 3 Papers',
              sub: 'Hello AI (ISBN 9999331718)',
              icon: <BookOpen size={14} className="text-[#9747FF]" />,
            },
          ].map((stat) => (
            <div
              key={stat.prop}
              className="p-4 bg-[#F5F5F7] border border-[#E5E5EA] hover:border-[#0D99FF] transition-colors"
            >
              <div className="flex items-center justify-between font-mono text-[10px] text-[#75757A]">
                <span>{stat.prop}</span>
                {stat.icon}
              </div>
              <div className="font-display text-xl sm:text-2xl font-extrabold text-[#1E1E1E] mt-1">
                {stat.val}
              </div>
              <div className="text-xs text-[#4A4A4F] mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* Quick Access Action Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D99FF] hover:bg-[#0B84E0] text-white font-mono text-xs uppercase tracking-wider font-bold transition-colors shadow-sm"
          >
            <span>Explore Case Studies (04)</span>
            <ArrowDownRight size={15} />
          </a>

          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#1E1E1E] hover:bg-[#2C2C2C] text-white font-mono text-xs uppercase tracking-wider font-bold transition-colors"
          >
            <Download size={14} />
            <span>Download Resume.pdf</span>
          </a>

          <a
            href="#publications"
            className="inline-flex items-center gap-2 px-4 py-3 bg-white hover:bg-[#F5F5F7] text-[#1E1E1E] border border-[#E5E5EA] font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
          >
            <CheckCircle2 size={14} className="text-[#9747FF]" />
            <span>Hello AI Book &amp; Papers</span>
          </a>
        </div>

        {/* Bottom Center Figma Dimension Pill */}
        {inspectMode && (
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-[#0D99FF] text-white font-mono text-[10px] font-bold shadow-sm">
            1120 × Hug
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;