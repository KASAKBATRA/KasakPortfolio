import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Layers, Sparkles } from 'lucide-react';

interface SlidePageFlipWrapperProps {
  slideNumber: string;
  totalSlides?: string;
  slideCode: string;
  slideTitle: string;
  id: string;
  forceFlipTrigger?: number;
  children: React.ReactNode;
}

/**
 * Wraps each portfolio section as a 3D Book Page / PowerPoint Slide that physically
 * flips open from the left book spine (-68deg rotateY + 3D perspective depth) as the user
 * scrolls or clicks the Next/Prev Slide buttons.
 */
const SlidePageFlipWrapper: React.FC<SlidePageFlipWrapperProps> = ({
  slideNumber,
  totalSlides = '07',
  slideCode,
  slideTitle,
  id,
  forceFlipTrigger = 0,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [flipAngle, setFlipAngle] = useState<number>(0);
  const [tiltX, setTiltX] = useState<number>(0);
  const [depthZ, setDepthZ] = useState<number>(0);
  const [pageGlow, setPageGlow] = useState<number>(0);
  const [manualFlipping, setManualFlipping] = useState<boolean>(false);

  // Trigger a dramatic 3D page-turn sweep when user clicks "Flip Slide" or navigates via HUD
  useEffect(() => {
    if (forceFlipTrigger > 0) {
      setManualFlipping(true);
      const timer = setTimeout(() => setManualFlipping(false), 720);
      return () => clearTimeout(timer);
    }
  }, [forceFlipTrigger]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const updateScrollFlip = () => {
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Calculate normalized position of the section relative to the viewport
      // When entering from bottom: rect.top goes from vh -> vh * 0.22
      // When exiting through top: rect.bottom goes from vh * 0.45 -> 0
      if (rect.top > vh * 0.18) {
        // Incoming page flipping open like a book leaf from the left spine
        const enterRatio = Math.min(1, Math.max(0, (rect.top - vh * 0.18) / (vh * 0.78)));
        const eased = Math.pow(enterRatio, 1.35);
        setFlipAngle(-eased * 58); // Rotates from -58deg open to 0deg flat
        setTiltX(eased * 10);
        setDepthZ(-eased * 110);
        setPageGlow(eased);
      } else if (rect.bottom < vh * 0.55 && rect.bottom > -100) {
        // Outgoing page flipping away like turning to the next PowerPoint slide / book page
        const exitRatio = Math.min(1, Math.max(0, (vh * 0.55 - rect.bottom) / (vh * 0.6)));
        const eased = Math.pow(exitRatio, 1.3);
        setFlipAngle(eased * 52); // Flips up/left +52deg as next page takes over
        setTiltX(-eased * 8);
        setDepthZ(-eased * 95);
        setPageGlow(eased);
      } else {
        setFlipAngle(0);
        setTiltX(0);
        setDepthZ(0);
        setPageGlow(0);
      }
    };

    window.addEventListener('scroll', updateScrollFlip, { passive: true });
    window.addEventListener('resize', updateScrollFlip);
    updateScrollFlip();

    return () => {
      window.removeEventListener('scroll', updateScrollFlip);
      window.removeEventListener('resize', updateScrollFlip);
    };
  }, []);

  const triggerManualPageTurn = () => {
    setManualFlipping(true);
    setTimeout(() => setManualFlipping(false), 720);
  };

  return (
    <div
      id={id}
      ref={containerRef}
      className="relative py-7 sm:py-11 px-3 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      style={{
        perspective: '2200px',
      }}
    >
      {/* 3D Book-Spine Left Binding Rail */}
      <div
        aria-hidden="true"
        className="hidden sm:flex flex-col items-center justify-between absolute left-2 sm:left-4 top-12 bottom-12 w-3 rounded-l-xl bg-gradient-to-b from-indigo-600 via-cyan-500 to-indigo-700 shadow-[0_0_20px_rgba(79,70,229,0.35)] z-20"
      >
        <span className="w-1.5 h-3 rounded-full bg-white/70 mt-4" />
        <span className="w-1.5 h-3 rounded-full bg-white/70" />
        <span className="w-1.5 h-3 rounded-full bg-white/70 mb-4" />
      </div>

      {/* Stacked Underneath Book Pages Effect (Gives Physical 3D Deck Thickness) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 sm:inset-x-10 top-10 bottom-5 rounded-2xl bg-white/45 border border-indigo-200/70 translate-x-2.5 translate-y-2.5 -z-10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-7 sm:inset-x-12 top-12 bottom-3 rounded-2xl bg-indigo-100/40 border border-cyan-300/50 translate-x-5 translate-y-5 -z-20"
      />

      {/* Active 3D Page Leaf */}
      <div
        className={`relative rounded-2xl bg-white/88 backdrop-blur-xl border border-indigo-200/90 shadow-[0_24px_70px_-15px_rgba(15,23,42,0.14)] overflow-hidden transition-transform duration-150 ease-out ${
          manualFlipping ? 'animate-book-page-turn' : ''
        }`}
        style={{
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          transform: manualFlipping
            ? undefined
            : `rotateY(${flipAngle.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) translateZ(${depthZ.toFixed(1)}px)`,
        }}
      >
        {/* Dynamic 3D Page-Curl Spine Crease Shadow & Holographic Edge Shimmer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 z-20"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,23,42,0.14) 0%, rgba(79,70,229,0.06) 38%, rgba(255,255,255,0) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
          style={{
            opacity: Math.min(0.55, pageGlow * 0.7),
            background:
              'linear-gradient(115deg, rgba(6,182,212,0.16) 0%, rgba(79,70,229,0.12) 45%, transparent 80%)',
          }}
        />

        {/* Top PowerPoint / Tech Slide Deck Header Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-7 py-3 bg-slate-900 text-slate-100 border-b border-indigo-500/30 font-mono text-[11px]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 text-cyan-300 font-bold tracking-wider">
              <Layers size={11} />
              SLIDE {slideNumber} / {totalSlides}
            </span>
            <span className="text-indigo-400 font-bold">//</span>
            <span className="uppercase tracking-[0.14em] text-slate-200 font-semibold">
              {slideCode} — {slideTitle}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={triggerManualPageTurn}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyan-500/15 hover:bg-cyan-400/25 border border-cyan-400/40 text-cyan-300 text-[10px] uppercase tracking-wider font-semibold transition-colors"
              title="Trigger 3D Book Page Flip Animation"
            >
              <BookOpen size={11} />
              <span>3D Flip Page</span>
            </button>
            <div className="hidden md:flex items-center gap-1.5 text-[10px] text-slate-400">
              <Sparkles size={11} className="text-cyan-400" />
              <span>3D FOLIO ENGINE</span>
            </div>
          </div>
        </div>

        {/* Main Section Slide Content */}
        <div className="relative z-10">{children}</div>

        {/* Bottom Book Folio Footer Strip */}
        <div className="relative z-10 flex items-center justify-between px-4 sm:px-7 py-2.5 bg-slate-50/90 border-t border-indigo-100 font-mono text-[10px] uppercase tracking-[0.15em] text-slate-500">
          <span>KASAK // AI &amp; DATA ENGINEERING DECK</span>
          <span className="text-indigo-600 font-bold">
            FOLIO PAGE {slideNumber} ➔ SCROLL TO FLIP
          </span>
        </div>
      </div>
    </div>
  );
};

export default SlidePageFlipWrapper;
