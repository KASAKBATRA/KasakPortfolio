import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, RotateCw, FileText } from 'lucide-react';
import { PersonaType } from '../pages/HomePage';

interface ResearchProps {
  inspectMode?: boolean;
  activePersona?: PersonaType;
}

const PAPERS = [
  {
    code: 'PUB-02 // IJEDR',
    title: 'Nutricaree: Bridging Nutrition Science and Digital Wellness',
    venue: 'International Journal of Engineering Development and Research (Vol. 13, Issue 4 · 2025)',
    url: 'https://www.ijedr.org/',
  },
  {
    code: 'PUB-03 // IJPREMS',
    title: 'Data Science Solutions for Next Generation Cities',
    venue: 'International Journal of Progressive Research in Engineering Management and Science (Vol. 04, Issue 11 · 2024)',
    url: 'https://www.ijprems.com/',
  },
  {
    code: 'PUB-04 // NCBISF’24',
    title: 'Image to Pencil Recognition using Machine Learning and OpenCV',
    venue: 'National Conference Proceedings — Computer Vision & Applied Machine Learning (2024)',
    url: 'https://github.com/jyotirana2005/Image-to-Pencil-Recognition-Using-ML-OpenCV',
  },
];

const Research: React.FC<ResearchProps> = ({ inspectMode = true }) => {
  const [bookRotated, setBookRotated] = useState(false);

  return (
    <section id="publications" aria-labelledby="publications-heading" className="relative">
      <div id="writing" className="sr-only" aria-hidden="true" />
      <div id="research" className="sr-only" aria-hidden="true" />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-xs">
        <div className="flex items-center gap-2 text-[#9747FF] font-bold">
          <span>❖ Component 04 // Book_&_Research_Publications</span>
          <span className="px-2 py-0.5 rounded bg-[#9747FF]/10 text-[#9747FF] text-[10px]">
            1 Authored Book · 3 Papers
          </span>
        </div>
        <span className="text-[#75757A] text-[11px]">ISBN 9999331718 · Peer-Reviewed</span>
      </div>

      <div
        className={`relative bg-white p-6 sm:p-10 shadow-sm ${
          inspectMode ? 'figma-component-box' : 'border border-[#E5E5EA]'
        }`}
      >
        {inspectMode && (
          <>
            <span className="figma-handle-purple -top-1.5 -left-1.5" aria-hidden="true" />
            <span className="figma-handle-purple -top-1.5 -right-1.5" aria-hidden="true" />
            <span className="figma-handle-purple -bottom-1.5 -left-1.5" aria-hidden="true" />
            <span className="figma-handle-purple -bottom-1.5 -right-1.5" aria-hidden="true" />
          </>
        )}

        <div className="mb-8">
          <h2
            id="publications-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight"
          >
            Authored Book &amp; Research Playground
          </h2>
          <p className="text-sm text-[#4A4A4F] mt-1">
            Published textbook with Eliva Press and peer-reviewed machine learning &amp; data science papers.
          </p>
        </div>

        {/* Featured 3D Book Artboard */}
        <div className="p-6 sm:p-8 bg-[#1E1E1E] text-white mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center">
              <div
                onClick={() => setBookRotated(!bookRotated)}
                className="cursor-pointer select-none"
                style={{ perspective: '1200px' }}
              >
                <div
                  className="relative w-48 aspect-[4/5] bg-[#121316] border-2 border-[#0D99FF] p-5 flex flex-col justify-between shadow-2xl transition-transform duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: bookRotated
                      ? 'rotateY(-28deg) rotateX(6deg) scale(1.04)'
                      : 'rotateY(-12deg) rotateX(3deg)',
                  }}
                >
                  <div className="flex items-center justify-between font-mono text-[9px] text-[#0D99FF] border-b border-white/15 pb-1.5">
                    <span>ELIVA PRESS</span>
                    <span>BOOK</span>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-white leading-none">
                      Hello AI
                    </div>
                    <div className="text-xs text-zinc-300 mt-1.5 leading-snug">
                      A Friendly Introduction to Machine Learning
                    </div>
                  </div>
                  <div className="font-mono text-[10px] text-[#FFCD29] font-bold pt-2 border-t border-white/15">
                    ISBN 9999331718
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBookRotated(!bookRotated)}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-[#2C2C2C] hover:bg-[#0D99FF] font-mono text-[10px] uppercase text-white transition-colors"
              >
                <RotateCw size={11} />
                <span>{bookRotated ? 'Reset 3D Angle' : 'Rotate 3D Book'}</span>
              </button>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#9747FF] text-white font-mono text-xs font-bold">
                <BookOpen size={13} />
                <span>PUB-01 // AUTHORED TEXTBOOK</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Hello AI: A Friendly Introduction to Machine Learning
              </h3>
              <div className="font-mono text-xs text-[#FFCD29]">
                Publisher: Eliva Press · ISBN: 9999331718 · Author: Kasak
              </div>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                An intuitive guide to foundational machine learning algorithms, supervised regression, classification decision boundaries, and neural network concepts for students and engineers.
              </p>
              <div className="pt-2">
                <a
                  href="https://www.amazon.in/dp/9999331718"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0D99FF] hover:bg-[#0B84E0] text-white font-mono text-xs uppercase font-bold transition-colors"
                >
                  <span>View on Amazon India (ISBN 9999331718)</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Peer-Reviewed Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PAPERS.map((paper) => (
            <a
              key={paper.code}
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 bg-[#F5F5F7] border border-[#E5E5EA] hover:border-[#9747FF] flex flex-col justify-between transition-colors"
            >
              <div className="space-y-2.5">
                <div className="font-mono text-xs font-bold text-[#9747FF]">
                  {paper.code}
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#1E1E1E] group-hover:text-[#9747FF] transition-colors">
                  {paper.title}
                </h3>
                <p className="text-xs text-[#4A4A4F] leading-relaxed">{paper.venue}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-[#E5E5EA] flex items-center justify-between font-mono text-xs text-[#1E1E1E] font-bold">
                <span className="inline-flex items-center gap-1">
                  <FileText size={12} className="text-[#9747FF]" />
                  Inspect Paper
                </span>
                <ArrowUpRight size={14} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
