import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';

interface BeyondPost {
  id: string;
  image: string;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
  meta: string;
  title: string;
  caption: string;
  footnote: string;
}

const BEYOND_POSTS: BeyondPost[] = [
  {
    id: 'nptel-top2',
    image: '/cert 1.png',
    imageAlt: 'NPTEL Elite Top 2% certificate in Business Analytics and Data Mining Modeling using R',
    imageFit: 'contain',
    meta: 'NPTEL · IIT Roorkee · 2025',
    title: 'NPTEL, top 2% Elite',
    caption:
      'Finished in the top 2% for Business Analytics & Data Mining Modeling using R—combining statistical modelling, proctored assessments, and applied datasets.',
    footnote: 'Certificate · Analytics & R',
  },
  {
    id: 'codeveda-mentor',
    image: '/ach5-1.jpg',
    imageAlt: 'Kasak mentoring student teams at Codeveda Hackathon at Microsoft Gurugram',
    imageFit: 'cover',
    meta: 'Codeveda · Microsoft Gurugram · 2025',
    title: 'Hackathon mentor at Codeveda',
    caption:
      'Guided 15+ student teams from raw problem statements to working prototypes—reviewing model architecture, data pipelines, and final pitch clarity.',
    footnote: 'Mentorship · 15+ teams',
  },
  {
    id: 'nss-graphics',
    image: '/ach3.jpg',
    imageAlt: 'Kasak receiving Certificate of Appreciation as Graphics and Social Media Head of NSS Cell',
    imageFit: 'cover',
    meta: 'National Service Scheme · 2024–25',
    title: 'Graphics Head, NSS',
    caption:
      'Led visual identity and campaign graphics for the National Service Scheme cell, turning social awareness drives into crisp, readable design.',
    footnote: 'Leadership · Visual design',
  },
  {
    id: 'ibm-training',
    image: '/cert 3.jpeg',
    imageAlt: 'IBM Business Partner Project Completion Certificate for Foodie Forecast',
    imageFit: 'contain',
    meta: 'IBM Summer Training · 2024',
    title: 'IBM Summer Training',
    caption:
      'Completed 90 hours of hands-on training across machine learning, deep learning, generative AI, and IBM Cloud, shipping the Foodie Forecast project.',
    footnote: 'Training · ML & Cloud',
  },
  {
    id: 'codeveda-award',
    image: '/ach5-2.jpeg',
    imageAlt: 'Kasak receiving the Codeveda Mentor appreciation plaque on stage',
    imageFit: 'cover',
    meta: 'Mentorship · Community · 2025',
    title: 'Mentor recognition on stage',
    caption:
      'Honoured for mentoring builders across intensive hackathon sprints—my favourite part of tech is watching someone’s first model finally click.',
    footnote: 'Recognition · Community',
  },
  {
    id: 'ncbisf-conference',
    image: '/ach1.jpeg',
    imageAlt: 'Kasak presenting Image to Pencil Recognition research paper at NCBISF-24 National Conference',
    imageFit: 'contain',
    meta: 'NCBISF-24 National Conference · 2024',
    title: 'Conference speaker, NCBISF-24',
    caption:
      'Presented our computer vision paper on Image-to-Pencil Recognition using Machine Learning and OpenCV at the ADGIPS National Conference.',
    footnote: 'Research · OpenCV & ML',
  },
  {
    id: 'campus-volunteering',
    image: '/ach4.jpeg',
    imageAlt: 'Kasak coordinating campus technical event rounds with fellow students',
    imageFit: 'cover',
    meta: 'EPAM Scholar · Khelo India · 2024–25',
    title: 'EPAM Scholar & Khelo India Volunteer',
    caption:
      'Selected as an EPAM Systems Scholar (2024–25), volunteered at the Khelo India Para Games, and organised hands-on technical rounds on campus.',
    footnote: 'Scholarship · Volunteering',
  },
  {
    id: 'nptel-python',
    image: '/cert 2.png',
    imageAlt: 'NPTEL certification in Data Analytics with Python from IIT Roorkee',
    imageFit: 'contain',
    meta: 'NPTEL · IIT Roorkee · 2024',
    title: 'Data Analytics with Python',
    caption:
      'Completed the 12-week IIT Roorkee proctored course in Data Analytics with Python, sharpening statistical reasoning and analytical workflows.',
    footnote: 'Certificate · Python',
  },
];

const Education: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const pausedByInteractionRef = useRef(false);
  const isPlayingRef = useRef(true);

  isPlayingRef.current = isPlaying;

  // Continuous seamless horizontal glide on the LinkedIn-style feed track
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isPlayingRef.current && !pausedByInteractionRef.current && activeIndex === null) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          track.scrollLeft += speedPxPerSec * dt;
          if (track.scrollLeft >= halfWidth) {
            track.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex]);

  const stepCarousel = useCallback((dir: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    const cardStep = window.innerWidth < 640 ? 320 : 386;

    if (dir === 'prev' && track.scrollLeft < cardStep && halfWidth > 0) {
      track.scrollLeft += halfWidth;
    } else if (dir === 'next' && track.scrollLeft > halfWidth - cardStep && halfWidth > 0) {
      track.scrollLeft -= halfWidth;
    }

    track.scrollBy({
      left: dir === 'next' ? cardStep : -cardStep,
      behavior: 'smooth',
    });
  }, []);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % BEYOND_POSTS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + BEYOND_POSTS.length) % BEYOND_POSTS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activePost = activeIndex !== null ? BEYOND_POSTS[activeIndex] : null;
  const loopedPosts = [...BEYOND_POSTS, ...BEYOND_POSTS];

  return (
    <section className="bg-[#14261F] text-[#F0F1EF] py-20 sm:py-28">
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        {/* Header + clean minimal icon controls (no Right -> Left text button) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div>
            <p className="font-mono text-[12px] font-medium tracking-[0.14em] uppercase text-[#5BD69C]">
              Community &amp; Recognition
            </p>
            <h2 className="mt-2 font-display font-extrabold text-[44px] sm:text-[60px] lg:text-[72px] leading-[0.98] tracking-[-0.04em] text-white">
              Beyond the day job
            </h2>
            <p className="mt-3 text-[15px] leading-[1.64] text-[#C8D4CE] max-w-[540px] text-justify [hyphens:auto]">
              Certifications, mentorship moments, and community highlights—hover to pause or click
              any post to view full size.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause sliding feed' : 'Play sliding feed'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1C332A] border border-[#325446] text-[#F0F1EF] hover:bg-[#F0F1EF] hover:text-[#14261F] hover:border-[#F0F1EF] transition-colors shrink-0"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => stepCarousel('prev')}
              aria-label="Scroll previous post"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1C332A] border border-[#325446] text-[#F0F1EF] hover:bg-[#F0F1EF] hover:text-[#14261F] hover:border-[#F0F1EF] transition-colors shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => stepCarousel('next')}
              aria-label="Scroll next post"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1C332A] border border-[#325446] text-[#F0F1EF] hover:bg-[#F0F1EF] hover:text-[#14261F] hover:border-[#F0F1EF] transition-colors shrink-0"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-bleed LinkedIn-style horizontal sliding feed */}
      <div
        className="relative mt-10 sm:mt-12"
        onMouseEnter={() => {
          pausedByInteractionRef.current = true;
        }}
        onMouseLeave={() => {
          pausedByInteractionRef.current = false;
        }}
        onTouchStart={() => {
          pausedByInteractionRef.current = true;
        }}
        onTouchEnd={() => {
          pausedByInteractionRef.current = false;
        }}
      >
        {/* Subtle desktop edge fades matching Dark Forest backdrop */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-24 z-10 bg-gradient-to-r from-[#14261F] to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-24 z-10 bg-gradient-to-l from-[#14261F] to-transparent"
        />

        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar px-6 sm:px-10 py-2"
          role="region"
          aria-label="Beyond the day job LinkedIn-style highlight slider"
        >
          {loopedPosts.map((post, idx) => {
            const realIndex = idx % BEYOND_POSTS.length;
            return (
              <article
                key={`${post.id}-${idx}`}
                className="group w-[310px] sm:w-[366px] shrink-0 rounded-[20px] bg-white text-[#16181A] border border-[#2C4B3E]/40 overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1 shadow-[0_24px_48px_-22px_rgba(4,12,8,0.65)]"
              >
                {/* Top media frame (LinkedIn post image on top) */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(realIndex)}
                  aria-label={`View full image for ${post.title}`}
                  className={`relative w-full aspect-[16/10] overflow-hidden text-left focus-visible:outline-none ${
                    post.imageFit === 'contain' ? 'bg-[#F6F6F3] p-3' : 'bg-[#1D2B25]'
                  }`}
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      post.imageFit === 'contain'
                        ? 'object-contain rounded-[10px]'
                        : 'object-cover object-top'
                    }`}
                  />
                </button>

                {/* Bottom LinkedIn-style caption block */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#22332C] overflow-hidden shrink-0 flex items-end justify-center">
                      <img
                        src="/kasak-removebg-preview.png"
                        alt="Kasak"
                        className="w-8 h-8 object-contain object-bottom"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[14px] font-bold leading-tight text-[#16181A] truncate">
                        Kasak
                      </div>
                      <div className="text-[12px] text-[#6C7175] truncate mt-0.5">{post.meta}</div>
                    </div>
                  </div>

                  <h3 className="mt-4 font-display font-extrabold text-[19px] leading-[1.2] tracking-[-0.02em] text-[#16181A]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.62] text-[#45494C] flex-1 text-justify [hyphens:auto]">
                    {post.caption}
                  </p>

                  <div className="mt-5 pt-3.5 border-t border-[#ECEEE9] flex items-center justify-between gap-3 text-[12.5px]">
                    <span className="text-[#6C7175] truncate">{post.footnote}</span>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(realIndex)}
                      className="font-semibold text-[#14261F] hover:text-[#A8264A] transition-colors whitespace-nowrap shrink-0"
                    >
                      View photo
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen photo lightbox */}
      {activePost && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          className="fixed inset-0 z-50 bg-[#0D1612]/90 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-[860px] w-full rounded-[22px] bg-white text-[#16181A] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#14261F] flex items-center justify-center max-h-[65vh] overflow-hidden">
              <img
                src={activePost.image}
                alt={activePost.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[65vh] object-contain"
              />

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#14261F]/85 text-[#F0F1EF] hover:bg-[#14261F] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + BEYOND_POSTS.length) % BEYOND_POSTS.length)
                }
                aria-label="Previous highlight"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#14261F]/85 text-[#F0F1EF] hover:bg-[#14261F] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % BEYOND_POSTS.length)}
                aria-label="Next highlight"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#14261F]/85 text-[#F0F1EF] hover:bg-[#14261F] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 text-[13px] text-[#6C7175]">
                <span>{activePost.meta}</span>
                <span className="tabular-nums">
                  {activeIndex + 1} / {BEYOND_POSTS.length}
                </span>
              </div>
              <h3 className="mt-2 font-display font-extrabold text-[22px] sm:text-[24px] tracking-[-0.025em] text-[#16181A]">
                {activePost.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.64] text-[#45494C] text-justify [hyphens:auto]">
                {activePost.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
