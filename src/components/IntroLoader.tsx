import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
}

const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('kasak_universe_intro_seen');

    if (prefersReducedMotion || seen) {
      onComplete();
      return;
    }

    setVisible(true);

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const exitTimer = setTimeout(() => {
      sessionStorage.setItem('kasak_universe_intro_seen', 'true');
      setVisible(false);
      onComplete();
    }, 1050);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        sessionStorage.setItem('kasak_universe_intro_seen', 'true');
        setVisible(false);
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Loading Kasak Batra Portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => {
            sessionStorage.setItem('kasak_universe_intro_seen', 'true');
            setVisible(false);
            onComplete();
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#080910] px-6 select-none cursor-pointer"
        >
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-[120px]" />

          <div className="relative flex flex-col items-center text-center space-y-5 max-w-md w-full">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C4B5FD]">
              INITIALIZING DIGITAL UNIVERSE
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
              KASAK BATRA
            </h1>

            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A7BD]">
              AI · DATA SCIENCE · REMOTE AUDIT
            </p>

            <div className="w-full max-w-[240px] pt-2">
              <div className="h-[1px] w-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#7DD3FC] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#6C728B]">
                <span>CAG // PORTFOLIO 2026</span>
                <span className="text-[#7DD3FC]">{String(progress).padStart(3, '0')}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroLoader;
