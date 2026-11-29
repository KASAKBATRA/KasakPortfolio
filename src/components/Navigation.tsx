import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

interface NavAnchor {
  label: string;
  href: string;
}

const navAnchors: NavAnchor[] = [
  { label: 'Work', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Writing', href: '#publications' },
  { label: 'Stack', href: '#skills' },
  { label: 'Credentials', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const Navigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const ids = ['hero', 'projects', 'experience', 'publications', 'skills', 'education', 'contact'];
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
    <header className="sticky top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary Portfolio Navigation"
        className="max-w-4xl mx-auto h-14 px-3 sm:px-4 rounded-full bg-white/85 backdrop-blur-xl border border-black/[0.08] shadow-[0_10px_30px_-10px_rgba(18,19,22,0.1)] flex items-center justify-between gap-2"
      >
        {/* Left Identity Pill */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full hover:bg-black/[0.04] transition-colors"
        >
          <span className="w-8 h-8 rounded-full bg-[#121316] text-white font-display font-bold text-sm flex items-center justify-center shadow-sm">
            K
          </span>
          <div className="flex flex-col">
            <span className="font-display font-bold text-sm text-[#121316] leading-none">
              Kasak
            </span>
            <span className="font-mono text-[10px] text-[#71717A] leading-tight mt-0.5">
              AI &amp; Data · CAG
            </span>
          </div>
        </a>

        {/* Center Floating Links */}
        <div className="hidden md:flex items-center gap-1">
          {navAnchors.map((item) => {
            const isActive = activeId === item.href.replace('#', '');
            return (
              <a
                key={item.label}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#121316] text-white font-semibold shadow-sm'
                    : 'text-[#3F3F46] hover:text-[#121316] hover:bg-black/[0.04]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Resume CTA & Mobile Trigger */}
        <div className="flex items-center gap-2">
          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF5436] hover:bg-[#121316] text-white text-xs font-semibold transition-colors shadow-sm"
          >
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 rounded-full border border-black/10 bg-white flex items-center justify-center text-[#121316]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Card */}
      {mobileOpen && (
        <div className="md:hidden mt-2 max-w-md mx-auto rounded-3xl bg-white/95 backdrop-blur-xl border border-black/10 shadow-xl p-4 space-y-1">
          {navAnchors.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-[#121316] hover:bg-[#F3EFEA]"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navigation;