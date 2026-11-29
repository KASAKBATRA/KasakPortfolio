import React, { useState } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Research from '../components/Research';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';

export type PersonaType = 'all' | 'recruiter' | 'audit_lead' | 'researcher' | 'developer';

const HomePage: React.FC = () => {
  const [activePersona, setActivePersona] = useState<PersonaType>('all');
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [inspectMode, setInspectMode] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  return (
    <div
      className={`min-h-screen text-[#1E1E1E] transition-colors ${
        showGrid ? 'figma-grid-bg' : 'bg-[#F5F5F7]'
      }`}
    >
      {/* Dhiraj Chouhan-Style Figma Top Workspace Toolbar */}
      <Navigation
        activePersona={activePersona}
        onSelectPersona={setActivePersona}
        showGrid={showGrid}
        onToggleGrid={() => setShowGrid(!showGrid)}
        inspectMode={inspectMode}
        onToggleInspect={() => setInspectMode(!inspectMode)}
        zoomLevel={zoomLevel}
        onChangeZoom={setZoomLevel}
      />

      {/* Main Workspace Layout: Optional Left Layers Rail + Center Artboard Canvas + Right Properties Rail */}
      <div className="max-w-[1440px] mx-auto flex items-start">
        {/* Left Figma Layers & Pages Panel (Desktop XL) */}
        <aside
          aria-label="Canvas Layers Panel"
          className="hidden xl:block w-56 sticky top-14 h-[calc(100vh-3.5rem)] bg-white border-r border-[#E5E5EA] p-3.5 font-mono text-xs select-none overflow-y-auto"
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#75757A] pb-2 border-b border-[#E5E5EA]">
            Pages
          </div>
          <div className="py-2 space-y-1">
            <a
              href="#hero"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-[#0D99FF]/10 text-[#0D99FF] font-semibold"
            >
              <span>✦ 01_Portfolio_2026</span>
              <span className="text-[10px]">LIVE</span>
            </a>
            <a
              href="#publications"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-[#4A4A4F] hover:bg-black/5"
            >
              <span>📘 02_Hello_AI_Book</span>
            </a>
            <a
              href="/Kasak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-[#4A4A4F] hover:bg-black/5"
            >
              <span>📄 03_Resume_PDF</span>
              <span>↗</span>
            </a>
          </div>

          <div className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#75757A] pb-2 border-b border-[#E5E5EA]">
            Layers // Artboards
          </div>
          <nav className="py-2 space-y-1 text-[11px]">
            {[
              { id: '#hero', label: '# Hero_Canvas', color: 'text-[#0D99FF]' },
              { id: '#projects', label: '❖ Case_Studies (04)', color: 'text-[#9747FF]' },
              { id: '#experience', label: '# Career_Timeline', color: 'text-[#14AE5C]' },
              { id: '#publications', label: '❖ Book_&_Papers', color: 'text-[#9747FF]' },
              { id: '#skills', label: '# Tech_System_Tokens', color: 'text-[#0D99FF]' },
              { id: '#education', label: '# GATE_&_NET_Merit', color: 'text-[#F24822]' },
              { id: '#contact', label: '❖ Persona_Footer', color: 'text-[#9747FF]' },
            ].map((layer) => (
              <a
                key={layer.id}
                href={layer.id}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[#1E1E1E] hover:bg-[#0D99FF]/10 transition-colors"
              >
                <span className={`font-bold ${layer.color}`}>{layer.label.split(' ')[0]}</span>
                <span className="truncate">{layer.label.split(' ').slice(1).join(' ')}</span>
              </a>
            ))}
          </nav>

          {/* Active Persona Filter Indicator in Layers Panel */}
          <div className="mt-6 p-3 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-2">
            <div className="text-[10px] font-bold uppercase text-[#75757A]">
              Active Visitor Mode
            </div>
            <div className="font-sans text-xs font-bold text-[#1E1E1E] capitalize">
              {activePersona === 'all' ? '✦ Default Canvas View' : `Cursor: ${activePersona.replace('_', ' ')}`}
            </div>
            <p className="font-sans text-[11px] text-[#75757A] leading-snug">
              Click any floating cursor tag on the canvas to switch perspective.
            </p>
          </div>
        </aside>

        {/* Center Figma Infinite Canvas Stream */}
        <div
          className="flex-1 min-w-0 px-3 sm:px-6 lg:px-10 py-8 space-y-16 transition-transform duration-200 origin-top"
          style={{
            transform: zoomLevel !== 100 ? `scale(${zoomLevel / 100})` : undefined,
          }}
        >
          <Hero
            activePersona={activePersona}
            onSelectPersona={setActivePersona}
            inspectMode={inspectMode}
          />

          <Projects inspectMode={inspectMode} activePersona={activePersona} />

          <Experience inspectMode={inspectMode} activePersona={activePersona} />

          <Research inspectMode={inspectMode} activePersona={activePersona} />

          <Skills inspectMode={inspectMode} />

          <Education inspectMode={inspectMode} activePersona={activePersona} />

          <Contact
            activePersona={activePersona}
            onSelectPersona={setActivePersona}
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
