import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavAnchor {
  refId: string;
  label: string;
  href: string;
}

const navAnchors: NavAnchor[] = [
  { refId: 'AUD-01', label: 'Experience', href: '#experience' },
  { refId: 'AUD-02', label: 'Projects', href: '#projects' },
  { refId: 'AUD-03', label: 'Publications', href: '#publications' },
  { refId: 'AUD-04', label: 'Skills', href: '#skills' },
  { refId: 'AUD-05', label: 'Education', href: '#education' },
  { refId: 'AUD-06', label: 'Contact', href: '#contact' },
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
          if (rect.top <= 180 && rect.bottom >= 140) {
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
    <header className="sticky top-0 z-40 bg-[#F4F1EA]/95 border-b-2 border-[#111827]">
      <nav
        aria-label="Working Paper Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4"
      >
        {/* Report Header Title on the Left */}
        <a
          href="#hero"
          className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] text-[#111827] hover:text-[#7A1F2B] transition-colors whitespace-nowrap"
        >
          KASAK <span className="text-[#7A1F2B]">/</span> AI &amp; DATA SCIENCE <span className="text-[#7A1F2B]">/</span> PORTFOLIO
        </a>

        {/* Section Anchors on the Right with Reference Numbers */}
        <div className="hidden lg:flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.1em]">
          {navAnchors.map((item) => {
            const isActive = activeId === item.href.replace('#', '');
            return (
              <a
                key={item.refId}
                href={item.href}
                className={`px-1.5 py-0.5 transition-colors ${
                  isActive
                    ? 'bg-[#F2E205] text-[#111827] font-bold border-b-2 border-[#7A1F2B]'
                    : 'text-[#111827] hover:bg-[#F2E205] hover:text-[#111827]'
                }`}
              >
                <span className="text-[#7A1F2B] font-semibold mr-1">{item.refId}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden px-2.5 py-1.5 border border-[#111827] font-mono text-xs uppercase tracking-wider text-[#111827] hover:bg-[#F2E205] flex items-center gap-1.5"
          aria-label={mobileOpen ? 'Close index' : 'Open index'}
          aria-expanded={mobileOpen}
        >
          <span>INDEX</span>
          {mobileOpen ? <X size={14} /> : <Menu size={14} />}
        </button>
      </nav>

      {/* Mobile Working-Paper Index */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F4F1EA] border-b-2 border-[#111827] px-4 py-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7A1F2B] font-semibold pb-2 border-b border-[#C7C1B4]">
            WORKING PAPER SCHEDULE // REFERENCE INDEX
          </div>
          <div className="divide-y divide-[#C7C1B4]">
            {navAnchors.map((item) => (
              <a
                key={item.refId}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.1em] text-[#111827] hover:bg-[#F2E205] px-1"
              >
                <span className="font-semibold text-[#7A1F2B]">{item.refId}</span>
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