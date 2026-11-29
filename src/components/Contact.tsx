import React, { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MousePointer,
  Sparkles,
} from 'lucide-react';
import { PersonaType } from '../pages/HomePage';

interface ContactProps {
  activePersona?: PersonaType;
  onSelectPersona?: (p: PersonaType) => void;
}

const PERSONA_CARDS: {
  id: PersonaType;
  label: string;
  roleTitle: string;
  color: string;
  summary: string;
  cta: string;
}[] = [
  {
    id: 'recruiter',
    label: 'Recruiter reviewing qualifications',
    roleTitle: 'Hiring Manager / Talent Acquisition',
    color: '#F24822',
    summary:
      '94.5% B.Tech (AI & DS) · GATE 2026 & UGC NET Qualified · Young Professional at CAG of India · Immediate impact in Data Science, Analytics & Audit Engineering.',
    cta: 'Highlight Recruiter View',
  },
  {
    id: 'audit_lead',
    label: 'Audit Lead checking the numbers',
    roleTitle: 'Public Sector & Financial Audit Lead',
    color: '#0D99FF',
    summary:
      '11,200+ NREGA & GeM procurement records audited · Automated KNIME + Python + SQL reconciliation workflows · AWS S3 evidence pipelines.',
    cta: 'Highlight Audit Numbers',
  },
  {
    id: 'researcher',
    label: 'Researcher browsing publications',
    roleTitle: 'Academic / ML Author & Peer Reviewer',
    color: '#9747FF',
    summary:
      'Published author of "Hello AI: A Friendly Introduction to Machine Learning" (Eliva Press, ISBN 9999331718) + 3 peer-reviewed papers in IJEDR, IJPREMS & NCBISF.',
    cta: 'Highlight Research View',
  },
  {
    id: 'developer',
    label: 'Developer inspecting the stack',
    roleTitle: 'Data & Full-Stack Engineer',
    color: '#14AE5C',
    summary:
      'Python (Pandas, Scikit-Learn, GeoPandas), Advanced SQL (CTEs, Triggers, Window Functions), KNIME Analytics Platform, Power BI, and AWS S3.',
    cta: 'Highlight Engineering Stack',
  },
];

export const Contact: React.FC<ContactProps> = ({
  activePersona = 'all',
  onSelectPersona,
}) => {
  const [copied, setCopied] = useState(false);
  const email = 'arorakasak2005@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="relative pb-20 pt-8">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Figma Component Label */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#9747FF]">
            <span>❖ Component 07 // Interactive_Persona_Footer</span>
            <span className="rounded bg-[#9747FF]/10 px-1.5 py-0.5 text-[10px] text-[#9747FF]">
              Multiplayer Playground
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#6E6E73]">
            New Delhi, India · Open to Data Science, Analytics & AI Roles
          </span>
        </div>

        {/* Purple Master Component Box */}
        <div className="figma-component-box relative bg-white p-6 sm:p-10">
          {/* 4 Purple Corner Handles */}
          <div className="figma-handle-purple -left-1.5 -top-1.5" />
          <div className="figma-handle-purple -right-1.5 -top-1.5" />
          <div className="figma-handle-purple -bottom-1.5 -left-1.5" />
          <div className="figma-handle-purple -bottom-1.5 -right-1.5" />

          {/* Interactive Persona Selector (Dhiraj Chouhan's signature footer feature) */}
          <div className="mb-8 rounded-lg border border-black/10 bg-[#F5F5F7] p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#9747FF]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1E1E1E]">
                  Who&apos;s inspecting this canvas right now? (Click a cursor perspective)
                </span>
              </div>
              {activePersona !== 'all' && onSelectPersona && (
                <button
                  onClick={() => onSelectPersona('all')}
                  className="rounded border border-black/15 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#1E1E1E] hover:bg-black/5"
                >
                  Reset Canvas Filter ✕
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PERSONA_CARDS.map((p) => {
                const isSelected = activePersona === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      if (onSelectPersona) {
                        onSelectPersona(isSelected ? 'all' : p.id);
                      }
                    }}
                    className={`group flex flex-col justify-between rounded border p-3.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#1E1E1E] bg-[#1E1E1E] text-white shadow-md'
                        : 'border-black/10 bg-white text-[#1E1E1E] hover:border-[#0D99FF]'
                    }`}
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                          style={{ backgroundColor: p.color }}
                        >
                          <MousePointer className="h-2.5 w-2.5" />
                          {p.id.toUpperCase()}
                        </span>
                        <span
                          className={`font-mono text-[10px] ${
                            isSelected ? 'text-white/70' : 'text-[#6E6E73]'
                          }`}
                        >
                          {isSelected ? '● Active' : 'Select ↗'}
                        </span>
                      </div>
                      <div className="font-display text-sm font-bold leading-snug">
                        {p.label}
                      </div>
                      <p
                        className={`mt-1.5 text-[11px] leading-relaxed ${
                          isSelected ? 'text-white/80' : 'text-[#6E6E73]'
                        }`}
                      >
                        {p.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Call to Action */}
          <div className="grid grid-cols-1 gap-8 border-t border-black/10 pt-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="mb-2 inline-flex items-center gap-2 rounded bg-[#14AE5C]/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#14AE5C]">
                <span className="h-2 w-2 rounded-full bg-[#14AE5C]" />
                STATUS: READY FOR AUDIT, ANALYTICS & AI CHALLENGES
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#1E1E1E] sm:text-4xl">
                Let&apos;s turn messy data into audit-ready insight together.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#4A4A4F]">
                Whether you&apos;re hiring for Data Science, Analytics, Remote Audit, or looking to collaborate on Machine Learning research and publications — my inbox is open.
              </p>
            </div>

            {/* Email Copy & Links */}
            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="flex flex-col gap-2 sm:flex-row">
                <a
                  href={`mailto:${email}`}
                  className="flex flex-1 items-center justify-between rounded border border-[#0D99FF] bg-[#0D99FF] px-4 py-3 font-mono text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="h-4 w-4 shrink-0" />
                    {email}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>

                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded border border-black/15 bg-[#F5F5F7] px-4 py-3 font-mono text-xs font-bold text-[#1E1E1E] transition-colors hover:border-[#0D99FF] hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#14AE5C]" />
                      <span className="text-[#14AE5C]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Quick External Links */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <a
                  href="https://www.linkedin.com/in/kasak-batra/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded border border-black/10 bg-[#FAFAFC] px-3 py-2 font-mono text-[11px] font-semibold text-[#1E1E1E] hover:border-[#0D99FF] hover:text-[#0D99FF]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/KASAKBATRA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded border border-black/10 bg-[#FAFAFC] px-3 py-2 font-mono text-[11px] font-semibold text-[#1E1E1E] hover:border-[#0D99FF] hover:text-[#0D99FF]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href="https://www.elivapress.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded border border-black/10 bg-[#FAFAFC] px-3 py-2 font-mono text-[11px] font-semibold text-[#1E1E1E] hover:border-[#9747FF] hover:text-[#9747FF]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Hello AI Book
                </a>
                <a
                  href="/Kasak_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded border border-black/10 bg-[#FAFAFC] px-3 py-2 font-mono text-[11px] font-semibold text-[#1E1E1E] hover:border-[#14AE5C] hover:text-[#14AE5C]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Resume.pdf
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Figma Status Bar inside Footer */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-4 font-mono text-[10px] text-[#6E6E73]">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#0D99FF]" />
              <span>Drafts / Kasak_Batra_Portfolio_2026.fig · Canvas Mode</span>
            </div>
            <div>
              Designed & Engineered by Kasak Batra · Young Professional @ CAG of India
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;