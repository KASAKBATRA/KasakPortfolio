import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const cardLeftRef = useRef<HTMLDivElement>(null);
  const cardTopRightRef = useRef<HTMLDivElement>(null);
  const cardMidRightRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Multi-plane 3D scroll depth across all viewports (stronger choreography on desktop)
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const triggerConfig = {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        };

        if (titleRef.current) {
          gsap.to(titleRef.current, {
            y: 58,
            z: -160,
            rotateX: 18,
            scale: 0.93,
            opacity: 0.45,
            transformOrigin: '50% 80%',
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        if (portraitRef.current) {
          gsap.to(portraitRef.current, {
            y: -26,
            z: 50,
            rotateX: -7,
            transformOrigin: '50% 100%',
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        if (archRef.current) {
          gsap.to(archRef.current, {
            z: -35,
            scale: 0.96,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        if (portraitImgRef.current) {
          gsap.to(portraitImgRef.current, {
            y: -16,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        if (cardLeftRef.current) {
          gsap.to(cardLeftRef.current, {
            y: -58,
            x: -26,
            z: 85,
            rotateY: 18,
            rotateX: -10,
            rotateZ: -3,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        if (cardTopRightRef.current) {
          gsap.to(cardTopRightRef.current, {
            y: -76,
            x: 30,
            z: 110,
            rotateY: -20,
            rotateX: -12,
            rotateZ: 3.5,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        if (cardMidRightRef.current) {
          gsap.to(cardMidRightRef.current, {
            y: -42,
            x: 20,
            z: 65,
            rotateY: -15,
            rotateX: 9,
            rotateZ: -2,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }

        if (introRef.current) {
          gsap.to(introRef.current, {
            y: -24,
            z: 40,
            rotateY: 8,
            rotateX: 6,
            ease: 'none',
            scrollTrigger: triggerConfig,
          });
        }
      });

      mm.add('(max-width: 767px)', () => {
        const mobileTrigger = {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        };

        if (titleRef.current) {
          gsap.to(titleRef.current, {
            y: 28,
            rotateX: 14,
            scale: 0.95,
            opacity: 0.65,
            ease: 'none',
            scrollTrigger: mobileTrigger,
          });
        }

        if (portraitRef.current) {
          gsap.to(portraitRef.current, {
            y: -14,
            rotateX: -6,
            ease: 'none',
            scrollTrigger: mobileTrigger,
          });
        }
      });
    }, sectionRef);

    // Subtle pointer-reactive 3D stage tilt on fine-pointer desktop devices
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;

    const onPointerMove = (e: PointerEvent) => {
      if (!stageEl || !sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(stageEl, {
        rotateY: nx * 4.5,
        rotateX: -ny * 3.5,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onPointerLeave = () => {
      if (!stageEl) return;
      gsap.to(stageEl, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.9,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    if (!isCoarse && sectionEl && stageEl) {
      sectionEl.addEventListener('pointermove', onPointerMove, { passive: true });
      sectionEl.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      if (!isCoarse && sectionEl) {
        sectionEl.removeEventListener('pointermove', onPointerMove);
        sectionEl.removeEventListener('pointerleave', onPointerLeave);
      }
      ctx.revert();
    };
  }, []);

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-[#14261F] text-[#F0F1EF] overflow-hidden pt-4 sm:pt-6 perspective-stage"
    >
      <div
        ref={stageRef}
        className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-10 preserve-3d"
      >
        {/* Huge full-width display name behind the photo */}
        <div className="relative z-10 text-center select-none preserve-3d">
          <h1
            ref={titleRef}
            className="font-display font-extrabold uppercase text-[#F0F1EF] tracking-[-0.045em] leading-[0.86] whitespace-nowrap scroll-3d-item"
            style={{ fontSize: 'clamp(4.2rem, 18.5vw, 14.5rem)' }}
          >
            KASAK
          </h1>
        </div>

        {/* Desktop composition: floating cards + centered arched cut-out portrait + bottom-left intro */}
        <div className="relative -mt-4 sm:-mt-8 md:-mt-14 lg:-mt-16 min-h-[540px] md:min-h-[560px] lg:min-h-[600px] flex flex-col md:block preserve-3d">
          {/* Center arched frame + cut-out portrait */}
          <div
            ref={portraitRef}
            className="relative z-20 mx-auto w-[280px] sm:w-[340px] md:w-[380px] lg:w-[410px] h-[390px] sm:h-[460px] md:h-[560px] lg:h-[600px] flex items-end justify-center md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-0 scroll-3d-item"
          >
            {/* Subtle arch backdrop */}
            <div
              ref={archRef}
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 top-0 rounded-t-[210px] bg-[#22332C] scroll-3d-item"
            />
            <img
              ref={portraitImgRef}
              src="/kasak-removebg-preview.png"
              alt="Kasak portrait"
              className="relative z-10 w-full h-[94%] object-contain object-bottom select-none pointer-events-none scroll-3d-item"
            />
          </div>

          {/* Left floating card: 94.5% (desktop positioned) */}
          <div
            ref={cardLeftRef}
            className="hidden md:block absolute z-30 left-2 lg:left-6 top-[16%] w-[245px] lg:w-[265px] scroll-3d-item"
          >
            <div className="hero-card-drift-a rounded-[18px] bg-[#F0F1EF] text-[#16181A] px-6 py-5 shadow-[0_24px_48px_-20px_rgba(7,15,12,0.55)]">
              <div className="font-display font-extrabold text-[34px] leading-none tracking-[-0.03em] tabular-nums">
                94.5%
              </div>
              <p className="mt-2 text-[14px] leading-snug text-[#45494C]">
                B.Tech in AI &amp; Data Science
              </p>
            </div>
          </div>

          {/* Top-right floating card: Hello AI (desktop positioned) */}
          <div
            ref={cardTopRightRef}
            className="hidden md:block absolute z-30 right-2 lg:right-8 top-[12%] w-[245px] lg:w-[265px] scroll-3d-item"
          >
            <div className="hero-card-drift-b rounded-[18px] bg-[#F0F1EF] text-[#16181A] px-6 py-5 shadow-[0_24px_48px_-20px_rgba(7,15,12,0.55)]">
              <div className="font-display font-extrabold text-[24px] leading-tight tracking-[-0.02em]">
                Hello AI
              </div>
              <p className="mt-1.5 text-[14px] leading-snug text-[#45494C]">
                Author of a machine learning book
              </p>
            </div>
          </div>

          {/* Mid-right floating card: GATE + NET (desktop positioned) */}
          <div
            ref={cardMidRightRef}
            className="hidden md:block absolute z-30 right-6 lg:right-16 top-[44%] w-[235px] lg:w-[255px] scroll-3d-item"
          >
            <div className="hero-card-drift-c rounded-[18px] bg-[#F0F1EF] text-[#16181A] px-6 py-5 shadow-[0_24px_48px_-20px_rgba(7,15,12,0.55)]">
              <div className="font-display font-extrabold text-[24px] leading-tight tracking-[-0.02em]">
                GATE + NET
              </div>
              <p className="mt-1.5 text-[14px] leading-snug text-[#45494C]">
                Qualified both in 2026
              </p>
            </div>
          </div>

          {/* Mobile stat cards grid (clean stack below portrait on mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6 md:hidden relative z-30">
            <div className="rounded-[18px] bg-[#F0F1EF] text-[#16181A] px-5 py-4">
              <div className="font-display font-extrabold text-[28px] leading-none tracking-[-0.03em] tabular-nums">
                94.5%
              </div>
              <p className="mt-1.5 text-[13px] text-[#45494C]">B.Tech in AI &amp; Data Science</p>
            </div>
            <div className="rounded-[18px] bg-[#F0F1EF] text-[#16181A] px-5 py-4">
              <div className="font-display font-extrabold text-[22px] leading-tight tracking-[-0.02em]">
                Hello AI
              </div>
              <p className="mt-1 text-[13px] text-[#45494C]">Author of a machine learning book</p>
            </div>
            <div className="rounded-[18px] bg-[#F0F1EF] text-[#16181A] px-5 py-4">
              <div className="font-display font-extrabold text-[22px] leading-tight tracking-[-0.02em]">
                GATE + NET
              </div>
              <p className="mt-1 text-[13px] text-[#45494C]">Qualified both in 2026</p>
            </div>
          </div>

          {/* Bottom-left handwritten greeting + intro + CTA */}
          <div
            ref={introRef}
            className="relative z-30 mt-8 pb-10 md:mt-0 md:pb-0 md:absolute md:left-0 lg:left-2 md:bottom-10 max-w-[300px] scroll-3d-item"
          >
            <p className="font-handwriting text-[28px] sm:text-[31px] leading-[1.12] text-[#DFD8A9]">
              Hi! I analyse, build, write and teach.
            </p>
            <p className="mt-3 text-[14px] leading-[1.55] text-[#DCE1DD]">
              Data analyst and AI graduate from New Delhi, turning messy data into things people
              can actually use.
            </p>
            <div className="mt-5">
              <a
                href="#work"
                onClick={scrollToWork}
                className="inline-flex items-center justify-center rounded-full bg-[#F0F1EF] text-[#16181A] px-6 py-3 text-[14px] font-bold tracking-[-0.01em] hover:bg-white transition-colors min-h-[44px]"
              >
                Explore my work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;