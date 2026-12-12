import React, { useEffect, useRef } from 'react';

interface ScrollProgressBarProps {
  tone?: 'portfolio' | 'author';
}

const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ tone = 'portfolio' }) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const bar = barRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] h-[2.5px] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className={`h-full w-full origin-left will-change-transform ${
          tone === 'author'
            ? 'bg-gradient-to-r from-[#38B880] via-[#6AE6AD] to-[#DFD8A9]'
            : 'bg-gradient-to-r from-[#58D69B] via-[#DFD8A9] to-[#A8264A]'
        }`}
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

export default ScrollProgressBar;
