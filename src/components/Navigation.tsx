import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import MagneticButton from './MagneticButton';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'publications', label: 'Publications', href: '#publications' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Continuous top scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#7DD3FC]"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 px-4 sm:px-6'
            : 'py-5 px-5 sm:px-10'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'rounded-full bg-[#080910]/75 backdrop-blur-xl border border-white/10 px-5 sm:px-7 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'bg-transparent border border-transparent px-1 py-1'
          }`}
        >
          {/* Minimal Brand Monogram */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Kasak Batra Home"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5CF6] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4B5FD]" />
            </span>
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-white group-hover:text-[#C4B5FD] transition-colors">
              Kasak
            </span>
            <span className="hidden md:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6C728B] border-l border-white/10 pl-3">
              AI &amp; Data Science
            </span>
          </a>

          {/* Desktop Minimal Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#A1A7BD] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-white/[0.07] border border-[#8B5CF6]/40 -z-10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton
              href="/Kasak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Kasak_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#8B5CF6]/70 hover:bg-[#8B5CF6]/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-all duration-300"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7DD3FC]" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white hover:border-[#8B5CF6]/60 transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Cinematic Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-[#080910]/95 backdrop-blur-2xl flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <nav className="flex flex-col space-y-5">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-baseline justify-between border-b border-white/10 pb-3"
                >
                  <span className="font-display text-2xl font-bold text-white group-hover:text-[#C4B5FD] transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#6C728B] group-hover:text-[#7DD3FC]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 pt-6">
              <a
                href="/Kasak_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Kasak_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#8B5CF6] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-white font-semibold"
              >
                <span>Download Resume PDF</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex items-center justify-between font-mono text-[11px] text-[#6C728B]">
                <span>arorakasak2005@gmail.com</span>
                <span>New Delhi, IN</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;