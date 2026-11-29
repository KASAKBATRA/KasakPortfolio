import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, RotateCw } from 'lucide-react';

interface PublicationEntry {
  refCode: string;
  title: string;
  venue: string;
  note: string;
  url: string;
}

const papersList: PublicationEntry[] = [
  {
    refCode: 'PUB-02',
    title: 'Nutricaree: Bridging Nutrition Science and Digital Wellness',
    venue: 'IJEDR',
    note: 'International Journal of Engineering Development and Research (Vol. 13, Issue 4)',
    url: 'https://www.ijedr.org/',
  },
  {
    refCode: 'PUB-03',
    title: 'Data Science Solutions for Next Generation Cities',
    venue: 'IJPREMS',
    note: 'International Journal of Progressive Research in Engineering Management and Science (Vol. 04, Issue 11)',
    url: 'https://www.ijprems.com/',
  },
  {
    refCode: 'PUB-04',
    title: 'Image to Pencil Recognition using Machine Learning and OpenCV',
    venue: "NCBISF'24",
    note: 'National Conference Proceedings — Computer Vision & Machine Learning',
    url: 'https://github.com/jyotirana2005/Image-to-Pencil-Recognition-Using-ML-OpenCV',
  },
];

const Research: React.FC = () => {
  const [bookFlipped, setBookFlipped] = useState(false);

  return (
    <section id="publications" aria-labelledby="aud-03-heading" className="p-6 sm:p-10">
      <div id="writing" className="sr-only" aria-hidden="true" />
      <div id="research" className="sr-only" aria-hidden="true" />

      {/* Section Reference Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-10 border-b border-slate-200">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-indigo-600 font-bold flex items-center gap-2">
            <BookOpen size={14} className="text-cyan-600" />
            <span>REF // AUD-03 · AUTHORED BOOK &amp; RESEARCH</span>
          </div>
          <h2
            id="aud-03-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-[-0.03em] mt-1"
          >
            AUD-03 Publications
          </h2>
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.12em] text-slate-500">
          3D INTERACTIVE BIBLIOGRAPHY // 04 WORKS
        </div>
      </div>

      {/* 1. Featured Entry at Top: Interactive 3D Rotating Book "Hello AI" */}
      <article className="rounded-2xl border border-indigo-200/90 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white p-6 sm:p-9 mb-8 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.45)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive 3D Book Model */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div
              onClick={() => setBookFlipped(!bookFlipped)}
              className="relative cursor-pointer select-none group"
              style={{ perspective: '1400px' }}
              title="Click to 3D Flip Book Cover"
            >
              {/* 3D Book Container */}
              <div
                className="relative w-[220px] sm:w-[240px] aspect-[4/5] transition-transform duration-700 ease-out"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: bookFlipped
                    ? 'rotateY(-34deg) rotateX(8deg) scale(1.03)'
                    : 'rotateY(-16deg) rotateX(4deg)',
                }}
              >
                {/* 3D Book Spine on Left */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-7 bg-gradient-to-b from-indigo-700 via-indigo-900 to-slate-950 border-l border-indigo-400/40"
                  style={{
                    transformOrigin: 'left center',
                    transform: 'rotateY(-90deg)',
                  }}
                />

                {/* 3D Layered White Paper Pages Block on Right Edge */}
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 -right-3 w-4 rounded-r bg-gradient-to-r from-slate-200 via-white to-slate-300 shadow-inner"
                  style={{
                    transform: 'translateZ(-8px)',
                  }}
                />

                {/* Front Cover in Deep Ink (#111827) with Holographic Accents */}
                <div className="relative h-full w-full rounded-r-xl bg-[#111827] text-slate-100 border-2 border-cyan-400/50 p-6 flex flex-col justify-between shadow-[15px_20px_45px_rgba(0,0,0,0.65)]">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-300 border-b border-slate-700 pb-2">
                    <span>MONOGRAPH // PUB-01</span>
                    <span>3D EDITION</span>
                  </div>

                  <div className="my-5 space-y-2.5">
                    <div className="inline-block px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/40 font-mono text-[9px] uppercase tracking-widest text-indigo-300">
                      MACHINE LEARNING
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none">
                      Hello AI
                    </div>
                    <div className="font-sans text-xs sm:text-sm text-slate-300 leading-snug">
                      A Friendly Introduction to Machine Learning
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-700/80 font-mono text-[10px] uppercase tracking-[0.1em] text-amber-300 font-bold">
                    Eliva Press, ISBN 9999331718
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setBookFlipped(!bookFlipped)}
              className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 hover:bg-indigo-600 border border-slate-700 font-mono text-[10px] uppercase tracking-wider text-cyan-300 transition-colors"
            >
              <RotateCw size={11} />
              <span>{bookFlipped ? 'Reset 3D Book Angle' : 'Rotate 3D Book Cover'}</span>
            </button>
          </div>

          {/* Right Book Details & VERIFIED Stamp */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-300 font-bold">
                PUB-01 // AUTHORED TEXTBOOK
              </span>
              <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/50 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                VERIFIED
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-[-0.025em]">
              Hello AI: A Friendly Introduction to Machine Learning
            </h3>

            <div className="font-mono text-xs uppercase tracking-[0.12em] text-indigo-300 font-semibold">
              PUBLISHER: ELIVA PRESS · ISBN: 9999331718 · AUTHOR: KASAK
            </div>

            <p className="font-sans text-[16px] leading-[1.65] text-slate-300 max-w-[64ch]">
              Foundational machine learning textbook covering supervised regression, classification boundaries, unsupervised clustering, and neural network intuition for students and engineering practitioners.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.12em]">
              <a
                href="https://www.amazon.in/dp/9999331718"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold shadow-[0_10px_25px_rgba(6,182,212,0.3)] transition-all"
              >
                <span>AMAZON CATALOG (ISBN 9999331718)</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* 2. Peer-Reviewed Journal & Conference Papers List */}
      <div className="space-y-3.5">
        {papersList.map((paper) => (
          <article
            key={paper.refCode}
            className="tech-card-3d group rounded-xl border border-indigo-200/90 bg-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.12em]">
                <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold">
                  {paper.refCode}
                </span>
                <span>·</span>
                <span className="font-bold text-slate-800">{paper.venue}</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tight">
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-baseline gap-2"
                >
                  <span>{paper.title}</span>
                  <ArrowUpRight size={15} className="text-indigo-600 flex-shrink-0" />
                </a>
              </h3>

              <p className="font-sans text-[15px] text-slate-600 leading-[1.55]">
                {paper.note}
              </p>
            </div>

            <div className="flex items-center gap-4 self-start md:self-center flex-shrink-0">
              <span className="verified-stamp-plain">VERIFIED</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Research;
