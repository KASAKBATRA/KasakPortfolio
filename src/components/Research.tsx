import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import MagneticButton from './MagneticButton';

const PAPERS = [
  {
    code: '01 · IJEDR · NOV 2025',
    title: 'Nutricaree: Bridging Nutrition Science and Digital Wellness',
    venue:
      'International Journal of Engineering Development and Research (Vol. 13, Issue 4 · November 2025)',
    abstract:
      'Explores computational nutrition science and digital wellness recommendation models for personalized health analytics.',
    url: 'https://www.ijedr.org/',
    image: null,
  },
  {
    code: '02 · IJPREMS · NOV 2024',
    title: 'Data Science Solutions for Next Generation Cities',
    venue:
      'International Journal of Progressive Research in Engineering Management and Science (Vol. 04, Issue 11 · pp. 928–930)',
    abstract:
      'Investigates data-driven urban intelligence frameworks, predictive analytics, and scalable smart-city infrastructure planning.',
    url: 'https://www.ijprems.com/',
    image: '/ach2.png',
  },
  {
    code: '03 · NCBISF’24 · 2024',
    title: 'Image to Pencil Recognition using Machine Learning and OpenCV',
    venue:
      'National Conference Proceedings — Computer Vision & Applied Machine Learning (2024)',
    abstract:
      'Details automated computer vision edge detection, grayscale inversion filtering, and pencil sketch synthesis using OpenCV.',
    url: 'https://github.com/jyotirana2005/Image-to-Pencil-Recognition-Using-ML-OpenCV',
    image: '/ach1.jpeg',
  },
];

const BOOK_VIEWS = [
  { id: 'cover', label: '3D Cover', src: '/projects/hello-ai-cover.svg' },
  { id: 'photo1', label: 'Edition I', src: '/Photo1.jpg' },
  { id: 'photo2', label: 'Edition II', src: '/Photo2.jpg' },
];

const Research: React.FC = () => {
  const bookRef = useRef<HTMLDivElement | null>(null);
  const [bookTilt, setBookTilt] = useState({ rx: 4, ry: -18, gx: 30, gy: 25, hovered: false });
  const [activeView, setActiveView] = useState(0);

  const handleBookMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!bookRef.current) return;
    const rect = bookRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setBookTilt({
      rx: (0.5 - py) * 20,
      ry: (px - 0.5) * 32 - 10,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleBookLeave = () => {
    setBookTilt({ rx: 4, ry: -18, gx: 30, gy: 25, hovered: false });
  };

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="relative py-28 sm:py-36 px-5 sm:px-10"
    >
      <div id="writing" className="sr-only" aria-hidden="true" />
      <div id="research" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 mb-14"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#C4B5FD]">
            05 // Authorship &amp; Research — Publications
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6C728B]">
            1 Published Book · 3 Peer-Reviewed Papers
          </span>
        </motion.div>

        <motion.h2
          id="publications-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03] mb-16"
          style={{ fontSize: 'clamp(2.2rem, 4.8vw, 4rem)' }}
        >
          Published Book &amp;
          <br />
          <span className="text-[#C4B5FD]">Academic Research.</span>
        </motion.h2>

        {/* ============================================================
            3D BOOK SHOWCASE — HELLO AI (ELIVA PRESS, ISBN 9999331718)
           ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85 }}
          className="glass-panel rounded-3xl p-7 sm:p-12 lg:p-14 mb-16 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#8B5CF6]/18 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-[#7DD3FC]/12 blur-[120px]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left 3D Interactive Book Stage (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                ref={bookRef}
                onMouseMove={handleBookMove}
                onMouseLeave={handleBookLeave}
                style={{ perspective: '1400px' }}
                className="py-6 px-4 cursor-pointer select-none"
              >
                <div
                  className="relative w-56 sm:w-64 aspect-[3/4] transition-transform duration-300 ease-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateX(${bookTilt.rx}deg) rotateY(${bookTilt.ry}deg) scale(${
                      bookTilt.hovered ? 1.04 : 1
                    })`,
                  }}
                >
                  {/* Realistic Book Spine */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 bottom-0 -left-5 w-6 rounded-l-md bg-gradient-to-r from-[#1A1633] via-[#34236B] to-[#121526] border-y border-l border-white/15"
                    style={{
                      transform: 'rotateY(-82deg) translateZ(12px)',
                      transformOrigin: 'right center',
                    }}
                  />

                  {/* Subtle Paper Edge Thickness on Right */}
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 -right-2.5 w-3 rounded-r-sm bg-gradient-to-b from-[#E4E7F0] via-[#C9CFE2] to-[#E4E7F0] opacity-85"
                    style={{
                      transform: 'translateZ(-6px)',
                    }}
                  />

                  {/* Front Hardcover Face */}
                  <div className="relative h-full w-full rounded-r-xl rounded-l-[3px] overflow-hidden border border-white/20 bg-[#0D1020] shadow-[0_32px_65px_-16px_rgba(0,0,0,0.85),0_0_45px_-12px_rgba(139,92,246,0.45)]">
                    <img
                      src={BOOK_VIEWS[activeView].src}
                      alt="Hello AI: A Friendly Introduction to Machine Learning by Kasak"
                      className="h-full w-full object-cover"
                    />
                    {/* Dynamic specular lighting sweep on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                      style={{
                        opacity: bookTilt.hovered ? 0.65 : 0.2,
                        background: `radial-gradient(280px circle at ${bookTilt.gx}% ${bookTilt.gy}%, rgba(255,255,255,0.32), transparent 65%)`,
                      }}
                    />
                    {/* Spine crease highlight */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/50 via-white/10 to-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* View Switcher (3D Cover + Real Book Photos) */}
              <div className="mt-4 flex items-center gap-2">
                {BOOK_VIEWS.map((view, idx) => (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveView(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
                      activeView === idx
                        ? 'bg-[#8B5CF6] text-white font-semibold'
                        : 'border border-white/12 bg-white/[0.03] text-[#A1A7BD] hover:text-white'
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
              <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6C728B]">
                Move pointer across cover for 3D lighting
              </span>
            </div>

            {/* Right Book Editorial Metadata (7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C4B5FD]">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Authored Book · Eliva Press</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-[1.08]">
                Hello AI: A Friendly Introduction to Machine Learning
              </h3>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#7DD3FC]">
                <span>Publisher: Eliva Press</span>
                <span className="text-white/20">/</span>
                <span>ISBN: 9999331718</span>
                <span className="text-white/20">/</span>
                <span>Author: Kasak</span>
              </div>

              <p className="text-sm sm:text-base text-[#D7DBE8] leading-[1.8] font-light max-w-2xl">
                A beginner-friendly guide designed to simplify Artificial Intelligence and Machine Learning concepts through practical insights, intuitive explanations of supervised regression, classification decision boundaries, and neural network foundations for students and engineers. Available worldwide on Eliva Bookstore and Amazon.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="https://www.amazon.in/dp/9999331718"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-white font-semibold shadow-[0_0_32px_-8px_rgba(139,92,246,0.75)] transition-colors"
                >
                  <span>View on Amazon (ISBN 9999331718)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ============================================================
            3 PEER-REVIEWED RESEARCH PAPERS — EDITORIAL LEDGER
           ============================================================ */}
        <div className="space-y-4">
          {PAPERS.map((paper, idx) => (
            <motion.a
              key={paper.code}
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="group glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 block"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 flex-1">
                {paper.image && (
                  <div className="h-20 w-28 shrink-0 rounded-xl overflow-hidden border border-white/10 bg-[#080910]">
                    <img
                      src={paper.image}
                      alt={paper.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7DD3FC]">
                    {paper.code}
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-white group-hover:text-[#C4B5FD] transition-colors">
                    {paper.title}
                  </h3>
                  <p className="font-mono text-[11px] text-[#A1A7BD]">{paper.venue}</p>
                  <p className="text-xs sm:text-sm text-[#A1A7BD]/90 font-light max-w-3xl leading-relaxed">
                    {paper.abstract}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-white shrink-0 self-start md:self-center">
                <FileText className="w-3.5 h-3.5 text-[#C4B5FD]" />
                <span className="editorial-link">Read Paper</span>
                <ArrowUpRight className="w-4 h-4 text-[#7DD3FC] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
