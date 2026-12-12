import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EMOTION_WHEEL = [
  { label: 'calm', color: '#3E849C', start: -135, end: -90 },
  { label: 'serenity', color: '#4B8E5C', start: -90, end: -45 },
  { label: 'hope', color: '#B4B944', start: -45, end: 0 },
  { label: 'joy', color: '#E8B84B', start: 0, end: 45 },
  { label: 'warmth', color: '#E57A54', start: 45, end: 90 },
  { label: 'nostalgia', color: '#D64C64', start: 90, end: 135 },
  { label: 'wonder', color: '#8A56AC', start: 135, end: 180 },
  { label: 'clarity', color: '#4B64B4', start: 180, end: 225 },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const stackContainerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const visualRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeEmotion, setActiveEmotion] = useState<string>('nostalgia');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stackContainerRef.current) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { transformPerspective: 1200, rotateX: 22, y: 38, scale: 0.96, transformOrigin: '50% 100%' },
          {
            transformPerspective: 1200,
            rotateX: 0,
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 92%',
              end: 'top 46%',
              scrub: 0.55,
            },
          }
        );
      }

      const mm = gsap.matchMedia();

      // Desktop 3D stacking deck: cards tilt into place, then pitch backward in 3D space as the next card rises over
      mm.add('(min-width: 768px)', () => {
        const panels = panelRefs.current.filter((el): el is HTMLElement => el !== null);
        panels.forEach((panel, index) => {
          // Incoming 3D rise from slight tilt
          gsap.fromTo(
            panel,
            {
              transformPerspective: 1500,
              rotateX: 11,
              y: 44,
              transformOrigin: '50% 0%',
            },
            {
              transformPerspective: 1500,
              rotateX: 0,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top 96%',
                end: 'top 52%',
                scrub: 0.5,
              },
            }
          );

          // Recede into 3D depth as the next card slides over
          const nextPanel = panels[index + 1];
          if (nextPanel) {
            gsap.to(panel, {
              transformPerspective: 1500,
              scale: 0.91,
              rotateX: -12,
              y: -18,
              filter: 'brightness(0.86)',
              transformOrigin: '50% 0%',
              ease: 'none',
              scrollTrigger: {
                trigger: nextPanel,
                start: 'top 90%',
                end: 'top 18%',
                scrub: 0.5,
              },
            });
          }
        });

        // Sculptural 3D counter-tilt on each project's right-hand visual as you scroll through
        const visuals = visualRefs.current.filter((el): el is HTMLDivElement => el !== null);
        visuals.forEach((visual, idx) => {
          const dir = idx % 2 === 0 ? 1 : -1;
          gsap.fromTo(
            visual,
            {
              transformPerspective: 1100,
              rotateY: 13 * dir,
              rotateX: 9,
              y: 26,
              scale: 0.96,
            },
            {
              transformPerspective: 1100,
              rotateY: -9 * dir,
              rotateX: -6,
              y: -22,
              scale: 1.02,
              ease: 'none',
              scrollTrigger: {
                trigger: panelRefs.current[idx] || visual,
                start: 'top 88%',
                end: 'bottom 18%',
                scrub: 0.6,
              },
            }
          );
        });
      });

      // Mobile subtle 3D card pitch-in on scroll
      mm.add('(max-width: 767px)', () => {
        const panels = panelRefs.current.filter((el): el is HTMLElement => el !== null);
        panels.forEach((panel) => {
          gsap.fromTo(
            panel,
            { transformPerspective: 1000, rotateX: 12, y: 32, scale: 0.96, transformOrigin: '50% 100%' },
            {
              transformPerspective: 1000,
              rotateX: 0,
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top 94%',
                end: 'top 58%',
                scrub: 0.45,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="bg-[#F0F1EF] text-[#16181A] pt-8 sm:pt-12 pb-20 sm:pb-28"
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        <h2
          ref={headingRef}
          className="font-display font-extrabold text-[46px] sm:text-[62px] lg:text-[74px] leading-[1] tracking-[-0.04em] text-center text-[#16181A] mb-12 sm:mb-16 scroll-3d-item"
        >
          Selected work
        </h2>

        <div ref={stackContainerRef} className="space-y-8 md:space-y-12">
          {/* Panel 1: MapMyWork (Deep Green) */}
          <article
            ref={(el) => {
              panelRefs.current[0] = el;
            }}
            className="md:sticky md:top-20 rounded-[28px] bg-[#14261F] text-[#F0F1EF] p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center origin-top scroll-3d-item shadow-[0_32px_60px_-28px_rgba(20,38,31,0.4)]"
          >
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[13.5px] font-medium text-[#B8C4BE]">01 · Geospatial</p>
              <h3 className="font-display font-extrabold text-[36px] sm:text-[44px] leading-[1.02] tracking-[-0.03em] text-white">
                MapMyWork
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-[#DCE1DD]">
                An interactive map showing how a workforce is spread across cities. Filter it, click
                a marker, and see the numbers and details for that location.
              </p>
              <p className="text-[15px] leading-[1.6] text-[#DCE1DD]">
                <strong className="font-bold text-white">What I did:</strong> built the mapping
                logic, user-driven filters and click-enabled markers.
              </p>
              <p className="text-[13.5px] font-medium text-[#B8C4BE] pt-1">Python · GeoPandas</p>
              <div className="pt-2">
                <a
                  href="https://github.com/KASAKBATRA/MapMyWork-Workforce-mapping-with-user-input-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#F0F1EF] text-[#16181A] px-6 py-3 text-[14px] font-bold hover:bg-white transition-colors min-h-[44px]"
                >
                  View code
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                ref={(el) => {
                  visualRefs.current[0] = el;
                }}
                className="rounded-[20px] bg-[#F4F3EF] overflow-hidden aspect-[4/3] w-full flex items-center justify-center scroll-3d-item shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]"
              >
                <svg
                  viewBox="0 0 460 320"
                  role="img"
                  aria-label="MapMyWork geospatial cluster map illustration"
                  className="w-full h-full"
                >
                  {/* Subtle flat coordinate grid */}
                  <g stroke="#E3E2DC" strokeWidth="1">
                    <line x1="0" y1="64" x2="460" y2="64" />
                    <line x1="0" y1="128" x2="460" y2="128" />
                    <line x1="0" y1="192" x2="460" y2="192" />
                    <line x1="0" y1="256" x2="460" y2="256" />
                    <line x1="92" y1="0" x2="92" y2="320" />
                    <line x1="184" y1="0" x2="184" y2="320" />
                    <line x1="276" y1="0" x2="276" y2="320" />
                    <line x1="368" y1="0" x2="368" y2="320" />
                  </g>
                  {/* Region polygon matching screenshot */}
                  <polygon
                    points="116,108 190,56 296,94 366,64 384,174 316,216 266,294 202,226 122,190"
                    fill="#E2E1DC"
                    stroke="#16181A"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  {/* Workforce cluster markers */}
                  <circle cx="184" cy="112" r="13" fill="#A8264A" />
                  <circle cx="158" cy="176" r="5.5" fill="#A8264A" />
                  <circle cx="302" cy="138" r="23" fill="#A8264A" />
                  <circle cx="248" cy="212" r="9.5" fill="#A8264A" />
                </svg>
              </div>
            </div>
          </article>

          {/* Panel 2: EmotionsMemoria (Crimson) */}
          <article
            ref={(el) => {
              panelRefs.current[1] = el;
            }}
            className="md:sticky md:top-24 rounded-[28px] bg-[#A8264A] text-white p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center origin-top scroll-3d-item shadow-[0_32px_60px_-28px_rgba(90,14,36,0.45)]"
          >
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[13.5px] font-medium text-[#F5CCD7]">
                02 · AI web app, built solo
              </p>
              <h3 className="font-display font-extrabold text-[36px] sm:text-[44px] leading-[1.02] tracking-[-0.03em] text-white">
                EmotionsMemoria
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-[#F9E4EA]">
                Upload a photograph and it becomes a memory capsule, tagged on an eight-point
                emotion wheel, with colours that follow the mood and a certificate you can
                download.
              </p>
              <p className="text-[15px] leading-[1.6] text-[#F9E4EA]">
                <strong className="font-bold text-white">What I did:</strong> the idea, the
                interface and the live deployment.
              </p>
              <p className="text-[13.5px] font-medium text-[#F5CCD7] pt-1">React · Netlify</p>
              <div className="pt-2">
                <a
                  href="https://emotionsmemoria.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#16181A] px-6 py-3 text-[14px] font-bold hover:bg-[#F0F1EF] transition-colors min-h-[44px]"
                >
                  Open live app
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                ref={(el) => {
                  visualRefs.current[1] = el;
                }}
                className="rounded-[20px] bg-[#1A181B] overflow-hidden aspect-[4/3] w-full flex items-center justify-center p-6 scroll-3d-item shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)]"
              >
                <svg
                  viewBox="0 0 280 280"
                  role="img"
                  aria-label="EmotionsMemoria eight-point emotion wheel"
                  className="w-full max-w-[250px] h-auto"
                >
                  {EMOTION_WHEEL.map((seg) => (
                    <path
                      key={seg.label}
                      d={describeArc(140, 140, 96, seg.start, seg.end)}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth={activeEmotion === seg.label ? 24 : 20}
                      className="cursor-pointer transition-all duration-200"
                      onMouseEnter={() => setActiveEmotion(seg.label)}
                      onClick={() => setActiveEmotion(seg.label)}
                    />
                  ))}
                  <text
                    x="140"
                    y="146"
                    textAnchor="middle"
                    fill="#F0F1EF"
                    fontSize="19"
                    fontWeight="600"
                    fontFamily="Inter Tight, system-ui, sans-serif"
                  >
                    {activeEmotion}
                  </text>
                </svg>
              </div>
            </div>
          </article>

          {/* Panel 3: CampusHire Analytics (Pure White + Real Screenshot) */}
          <article
            ref={(el) => {
              panelRefs.current[2] = el;
            }}
            className="md:sticky md:top-28 rounded-[28px] bg-white text-[#16181A] p-7 sm:p-11 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center origin-top scroll-3d-item shadow-[0_32px_60px_-28px_rgba(22,24,26,0.18)]"
          >
            <div className="lg:col-span-6 space-y-4">
              <p className="text-[13.5px] font-medium text-[#6C7175]">03 · Full stack</p>
              <h3 className="font-display font-extrabold text-[36px] sm:text-[44px] leading-[1.02] tracking-[-0.03em] text-[#16181A]">
                CampusHire
                <br />
                Analytics
              </h3>
              <p className="text-[15.5px] leading-[1.6] text-[#3B3F42]">
                A placement management system that checks candidates automatically, so eligibility
                is verified from the database instead of by hand.
              </p>
              <p className="text-[15px] leading-[1.6] text-[#3B3F42]">
                <strong className="font-bold text-[#16181A]">What I did:</strong> the SQL back end
                and a responsive interface.
              </p>
              <p className="text-[13.5px] font-medium text-[#6C7175] pt-1">
                HTML · CSS · JavaScript · SQL
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/KASAKBATRA/CampusHire_Analytics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#14261F] text-[#F0F1EF] px-6 py-3 text-[14px] font-bold hover:bg-[#1E362C] transition-colors min-h-[44px]"
                >
                  View code
                </a>
                <Link
                  to="/campushire"
                  className="inline-flex items-center justify-center rounded-full bg-[#F0F1EF] text-[#16181A] px-6 py-3 text-[14px] font-bold hover:bg-[#E4E6E2] transition-colors min-h-[44px]"
                >
                  Case study
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                ref={(el) => {
                  visualRefs.current[2] = el;
                }}
                className="rounded-[20px] bg-[#F0F1EF] p-4 sm:p-5 overflow-hidden scroll-3d-item shadow-[0_24px_48px_-22px_rgba(20,38,31,0.22)]"
              >
                <img
                  src="/campushire-hero.png"
                  alt="CampusHire Analytics live interface screenshot"
                  loading="lazy"
                  className="w-full h-auto rounded-[14px] object-cover border border-[#E2E4E0]"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Projects;