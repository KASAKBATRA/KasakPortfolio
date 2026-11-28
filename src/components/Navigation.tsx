import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavItem {
  name: string;
  href: string;
  number: string;
}

const navItems: NavItem[] = [
  { name: 'Experience', href: '#experience', number: '01' },
  { name: 'Projects', href: '#projects', number: '02' },
  { name: 'Writing', href: '#writing', number: '03' },
  { name: 'Skills', href: '#skills', number: '04' },
  { name: 'Education', href: '#education', number: '05' },
  { name: 'Contact', href: '#contact', number: '06' },
];

const Navigation: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['hero', 'experience', 'projects', 'writing', 'skills', 'education', 'contact'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 160) {
            setActiveSection(id);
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
    <header className="sticky top-0 z-40 bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] transition-colors duration-200">
      <nav
        aria-label="Main Navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between"
      >
        {/* Editorial Masthead Brand */}
        <a
          href="#hero"
          className="font-serif text-2xl tracking-tight text-[var(--text-primary)] hover:opacity-80 transition-opacity"
        >
          Kasak<span className="text-[#E4472B]">.</span>
        </a>

        {/* Desktop Monospace Index Links */}
        <div className="hidden lg:flex items-center gap-7 font-mono text-xs uppercase tracking-[0.12em]">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.name}
                href={item.href}
                className={`py-1 transition-colors ${
                  isActive
                    ? 'text-[#E4472B] font-semibold border-b border-[#E4472B]'
                    : 'text-[var(--text-muted-readable)] hover:text-[#E4472B]'
                }`}
              >
                <span className="text-[#8A8577] mr-1.5">{item.number}</span>
                <span>{item.name}</span>
              </a>
            );
          })}
        </div>

        {/* Right Controls: Optional Inverted Ink Theme & Resume Link */}
        <div className="flex items-center gap-4">
          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-primary)] hover:text-[#E4472B] border-b border-[var(--text-primary)] hover:border-[#E4472B] pb-0.5 transition-colors"
          >
            <span>Resume PDF</span>
            <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="w-8 h-8 border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-primary)] hover:border-[#E4472B] hover:text-[#E4472B] transition-colors"
            aria-label={`Switch to ${theme === 'dark' ? 'cream paper' : 'ink dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'cream paper' : 'ink dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-8 h-8 border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-primary)] hover:text-[#E4472B]"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Index */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] px-5 py-6 space-y-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A8577]">
            TABLE OF CONTENTS
          </div>
          <div className="divide-y divide-[var(--border-hairline)]">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 flex items-baseline justify-between group"
              >
                <span className="font-serif text-2xl text-[var(--text-primary)] group-hover:text-[#E4472B]">
                  {item.name}
                </span>
                <span className="font-mono text-xs text-[#8A8577] group-hover:text-[#E4472B]">
                  {item.number}
                </span>
              </a>
            ))}
          </div>
          <div className="pt-2">
            <a
              href="/Kasak_Resume.pdf"
              download="Kasak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#E4472B] font-semibold"
            >
              <span>Download Resume (PDF)</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;