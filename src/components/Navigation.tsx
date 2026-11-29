import React from 'react';
import {
  MousePointer,
  Frame,
  Code2,
  Grid,
  Play,
  Download,
  ChevronDown,
} from 'lucide-react';
import { PersonaType } from '../pages/HomePage';

interface NavigationProps {
  activePersona?: PersonaType;
  onSelectPersona?: (p: PersonaType) => void;
  showGrid?: boolean;
  onToggleGrid?: () => void;
  inspectMode?: boolean;
  onToggleInspect?: () => void;
  zoomLevel?: number;
  onChangeZoom?: (z: number) => void;
}

const Navigation: React.FC<NavigationProps> = ({
  activePersona = 'all',
  onSelectPersona,
  showGrid = true,
  onToggleGrid,
  inspectMode = true,
  onToggleInspect,
  zoomLevel = 100,
  onChangeZoom,
}) => {
  return (
    <header className="sticky top-0 z-50 h-14 bg-[#1E1E1E] text-white border-b border-white/10 px-3 sm:px-5 flex items-center justify-between gap-2 select-none">
      {/* Left: Figma Toolbar Tools + File Breadcrumb */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Tool Icons Bar (Move, Frame, Inspect, Grid) */}
        <div className="flex items-center bg-[#2C2C2C] rounded-lg p-1 gap-0.5 border border-white/10">
          <button
            type="button"
            onClick={() => onSelectPersona?.('all')}
            className={`p-1.5 rounded-md transition-colors ${
              activePersona === 'all'
                ? 'bg-[#0D99FF] text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
            title="Select / Move Tool (V)"
            aria-label="Select Tool"
          >
            <MousePointer size={14} />
          </button>

          <a
            href="#projects"
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            title="Jump to Case Study Frames (F)"
            aria-label="Case Study Frames"
          >
            <Frame size={14} />
          </a>

          <button
            type="button"
            onClick={onToggleInspect}
            className={`p-1.5 rounded-md transition-colors ${
              inspectMode ? 'bg-[#9747FF] text-white' : 'text-zinc-400 hover:text-white'
            }`}
            title="Toggle Inspect Specs & Bounding Boxes (I)"
            aria-label="Toggle Inspect Mode"
          >
            <Code2 size={14} />
          </button>

          <button
            type="button"
            onClick={onToggleGrid}
            className={`p-1.5 rounded-md transition-colors ${
              showGrid ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'
            }`}
            title="Toggle Canvas Dot Grid (G)"
            aria-label="Toggle Canvas Grid"
          >
            <Grid size={14} />
          </button>
        </div>

        {/* File Title Breadcrumb */}
        <a
          href="#hero"
          className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-zinc-300 hover:text-white"
        >
          <span className="text-zinc-500">Drafts /</span>
          <span className="font-semibold text-white">Kasak_Batra_Portfolio_2026.fig</span>
          <span className="px-1.5 py-0.5 rounded bg-[#14AE5C]/20 border border-[#14AE5C]/40 text-[#14AE5C] text-[10px] font-bold">
            CAG · AI &amp; DS
          </span>
        </a>
      </div>

      {/* Center: Quick Artboard Navigation Tabs */}
      <nav
        aria-label="Artboard Navigation"
        className="hidden lg:flex items-center gap-1 bg-[#2C2C2C] px-2 py-1 rounded-lg border border-white/10 font-mono text-[11px]"
      >
        {[
          { label: 'Hero', href: '#hero' },
          { label: 'Case Studies', href: '#projects' },
          { label: 'Experience', href: '#experience' },
          { label: 'Hello AI Book', href: '#publications' },
          { label: 'Stack', href: '#skills' },
          { label: 'Contact', href: '#contact' },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="px-2.5 py-1 rounded text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Right: Multiplayer Collaborator Avatars + Zoom + Share/Resume CTA */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Multiplayer Persona Avatar Stack (Click to switch visitor perspective!) */}
        <div className="hidden md:flex items-center -space-x-1.5">
          {[
            { id: 'all' as PersonaType, label: 'K', title: 'Kasak (Owner)', bg: 'bg-[#0D99FF]' },
            { id: 'recruiter' as PersonaType, label: 'R', title: 'Recruiter View', bg: 'bg-[#F24822]' },
            { id: 'audit_lead' as PersonaType, label: 'A', title: 'CAG Audit Lead View', bg: 'bg-[#14AE5C]' },
            { id: 'researcher' as PersonaType, label: 'M', title: 'ML Researcher View', bg: 'bg-[#9747FF]' },
          ].map((av) => (
            <button
              key={av.id}
              type="button"
              onClick={() => onSelectPersona?.(av.id)}
              title={av.title}
              className={`w-7 h-7 rounded-full ${av.bg} text-white font-mono text-[11px] font-bold border-2 border-[#1E1E1E] flex items-center justify-center transition-transform hover:scale-110 hover:z-10 ${
                activePersona === av.id ? 'ring-2 ring-white z-10' : ''
              }`}
            >
              {av.label}
            </button>
          ))}
        </div>

        {/* Zoom Toggle */}
        <button
          type="button"
          onClick={() => onChangeZoom?.(zoomLevel === 100 ? 95 : 100)}
          className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded bg-[#2C2C2C] border border-white/10 font-mono text-[11px] text-zinc-300 hover:text-white"
          title="Toggle Canvas Zoom"
        >
          <span>{zoomLevel}%</span>
          <ChevronDown size={11} />
        </button>

        {/* Present / Resume Button */}
        <a
          href="/Kasak_Resume.pdf"
          download="Kasak_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D99FF] hover:bg-[#0B84E0] text-white font-mono text-xs font-semibold transition-colors shadow-sm"
        >
          <Play size={11} className="fill-current" />
          <span>Resume</span>
          <Download size={12} className="hidden sm:inline" />
        </a>
      </div>
    </header>
  );
};

export default Navigation;