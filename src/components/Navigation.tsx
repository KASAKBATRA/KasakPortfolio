import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

type NavItem =
  | { label: string; href: string; isRoute?: false }
  | { label: string; to: string; isRoute: true };

const navLinks: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Author', to: '/author', isRoute: true },
  { label: 'Contact', href: '#contact' },
];

const Navigation: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#14261F]/95 backdrop-blur-md border-b border-[#243E34]/80 text-[#F0F1EF]">
      <nav
        aria-label="Primary"
        className="max-w-[1320px] mx-auto px-6 sm:px-10 h-[68px] flex items-center justify-between gap-8"
      >
        {/* Zone 1: Crisp Tech Geometric Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2.5 group whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] border border-[#3B6B56] bg-[#1A3329] font-mono font-semibold text-[15px] text-[#5BD69C] group-hover:border-[#5BD69C] transition-colors">
            K
          </span>
          <span className="font-display font-bold text-[15px] tracking-[0.14em] uppercase text-[#F0F1EF] group-hover:text-white transition-colors">
            Kasak
          </span>
        </a>

        {/* Zone 2: Sharp single-line navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.isRoute ? (
                <Link
                  to={link.to}
                  className="font-serifAuthor italic font-medium text-[18px] tracking-[0.02em] text-[#DFD8A9] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-mono text-[12.5px] font-medium tracking-[0.06em] text-[#D4DDD8] hover:text-[#5BD69C] transition-colors whitespace-nowrap shrink-0"
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="/Kasak_Resume.pdf"
            download="Kasak_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#365C4C] bg-[#1A3228] px-4 py-2 font-mono text-[12px] font-medium text-[#F0F1EF] hover:border-[#5BD69C] hover:text-[#5BD69C] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <span>Resume.pdf</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] text-[#F0F1EF] hover:bg-[#1E352C] transition-colors"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="md:hidden bg-[#14261F] border-t border-[#22382F] px-6 pb-6 pt-3">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.isRoute ? (
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 font-serifAuthor italic text-[20px] font-medium text-[#DFD8A9] border-b border-[#1E342B]"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block py-3 font-mono text-[13.5px] font-medium text-[#F0F1EF] border-b border-[#1E342B]"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
            <li className="pt-3">
              <a
                href="/Kasak_Resume.pdf"
                download="Kasak_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#365C4C] bg-[#1A3228] px-5 py-2.5 font-mono text-[12.5px] font-medium text-[#F0F1EF]"
              >
                <span>Download Resume.pdf</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navigation;