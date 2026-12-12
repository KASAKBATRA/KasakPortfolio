import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ZoomTransitionSectionProps {
  children: React.ReactNode;
  bgClass: string;
  zIndex?: number;
  enableZoomOut?: boolean;
  topShadow?: boolean;
}

/**
 * Studio-grade depth zoom-out transition between alternating Dark <-> Light sections.
 * Uses pure GPU transform + opacity on a single outgoing ScrollTrigger (zero tween
 * conflicts, zero border-radius repaints, zero hourglass gaps). As you scroll past,
 * the section gently zooms out into depth while the next full-bleed theme glides cleanly over it.
 */
const ZoomTransitionSection: React.FC<ZoomTransitionSectionProps> = ({
  children,
  bgClass,
  zIndex = 10,
  enableZoomOut = true,
  topShadow = false,
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !enableZoomOut || !outerRef.current || !innerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.to(innerRef.current, {
          scale: 0.94,
          opacity: 0.55,
          y: 44,
          ease: 'none',
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'bottom bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, outerRef);

    return () => ctx.revert();
  }, [enableZoomOut]);

  return (
    <div
      ref={outerRef}
      style={{ zIndex }}
      className={`relative ${bgClass} overflow-x-clip ${
        topShadow ? 'shadow-[0_-20px_50px_-16px_rgba(7,15,11,0.22)]' : ''
      }`}
    >
      <div ref={innerRef} className="origin-bottom will-change-transform">
        {children}
      </div>
    </div>
  );
};

export default ZoomTransitionSection;
