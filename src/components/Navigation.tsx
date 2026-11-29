import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, BookOpen } from 'lucide-react';

interface NavAnchor {
  refId: string;
  label: string;
  href: string;
}

const navAnchors: NavAnchor[] = [
  { refId: '01', label: 'Experience', href: '#experience' },
  { refId: '02', label: 'Projects', href: '#projects' },
  { refId: '03', label: 'Publications', href: '#publications' },
  { refId: '04', label: 'Skills', href: '#skills' },
  { refId: '05', label: 'Education', href: '#education' },
  { refId: '06', label: 'Contact', href: '#contact' },
];

const Navigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const ids = ['hero', 'experience', 'projects', 'publications', 'skills', 'education', 'contact'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 140) {
            setActiveId(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-indigo-200/80 shadow-sm">
      <nav
        aria-label="3D Tech Portfolio Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-8 h-15 py-3 flex items-center justify-between gap-4"
      >
        {/* Left Tech Brand Header */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em] text-slate-900 hover:text-indigo-600 transition-colors whitespace-nowrap"
        >
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 text-white flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.35)]">
            <Cpu size={14} />
          </span>
          <span>
            KASAK <span className="text-indigo-600">/</span> AI &amp; DATA SCIENCE{' '}
            <span className="hidden sm:inline text-cyan-600">/ 3D DECK</span>
          </span>
        </a>

        {/* Desktop Slide Section Anchors */}
        <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em]">
          {navAnchors.map((item) => {
            const isActive = activeId === item.href.replace('#', '');
            return (
              <a
                key={item.refId}
                href={item.href}
                className={`px-2.5 py-1.5 rounded-lg transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white font-bold shadow-[0_4px_14px_rgba(79,70,229,0.28)]'
                    : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                <span className={isActive ? 'text-cyan-400 mr-1' : 'text-indigo-600 font-bold mr-1'}>
                  {item.refId}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right 3D Book-Flip Status Badge & Mobile Menu */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 font-mono text-[10px] uppercase tracking-wider text-indigo-700 font-semibold">
            <BookOpen size={11} className="text-cyan-600" />
            <span>3D PAGE-FLIP</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden px-2.5 py-1.5 rounded-lg border border-indigo-200 bg-white font-mono text-xs uppercase tracking-wider text-slate-900 hover:bg-indigo-50 flex items-center gap-1.5"
            aria-label={mobileOpen ? 'Close slide index' : 'Open slide index'}
            aria-expanded={mobileOpen}
          >
            <span>SLIDES</span>
            {mobileOpen ? <X size={14} /> : <Menu size={14} />}
          </button>
        </div>
      </nav>

      {/* Mobile Slide Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-indigo-200 px-4 py-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-indigo-600 font-bold pb-2 border-b border-slate-200">
            3D SLIDE DECK // CHAPTER JUMP
          </div>
          <div className="divide-y divide-slate-100">
            {navAnchors.map((item) => (
              <a
                key={item.refId}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.1em] text-slate-900 hover:bg-indigo-50 px-2 rounded"
              >
                <span className="font-bold text-indigo-600">SLIDE {item.refId}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;