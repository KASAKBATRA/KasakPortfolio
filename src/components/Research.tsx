import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, RotateCw, FileText } from 'lucide-react';

interface PublicationEntry {
  refCode: string;
  title: string;
  venue: string;
  year: string;
  note: string;
  url: string;
}

const papersList: PublicationEntry[] = [
  {
    refCode: 'PAPER 01',
    title: 'Nutricaree: Bridging Nutrition Science and Digital Wellness',
    venue: 'IJEDR Journal',
    year: '2025',
    note: 'International Journal of Engineering Development and Research (Vol. 13, Issue 4)',
    url: 'https://www.ijedr.org/',
  },
  {
    refCode: 'PAPER 02',
    title: 'Data Science Solutions for Next Generation Cities',
    venue: 'IJPREMS Journal',
    year: '2024',
    note: 'International Journal of Progressive Research in Engineering Management and Science (Vol. 04, Issue 11)',
    url: 'https://www.ijprems.com/',
  },
  {
    refCode: 'PAPER 03',
    title: 'Image to Pencil Recognition using Machine Learning and OpenCV',
    venue: "NCBISF'24 Conference",
    year: '2024',
    note: 'National Conference Proceedings — Computer Vision & Applied Machine Learning',
    url: 'https://github.com/jyotirana2005/Image-to-Pencil-Recognition-Using-ML-OpenCV',
  },
];

const Research: React.FC = () => {
  const [bookFlipped, setBookFlipped] = useState(false);

  return (
    <section id="publications" aria-labelledby="writing-heading" className="py-16 sm:py-24">
      <div id="writing" className="sr-only" aria-hidden="true" />
      <div id="research" className="sr-only" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-xs uppercase tracking-wider text-[#FF5436] font-semibold mb-3 shadow-sm">
              <BookOpen size={12} />
              <span>03 // AUTHORSHIP &amp; RESEARCH</span>
            </div>
            <h2
              id="writing-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#121316] tracking-[-0.03em]"
            >
              Published{' '}
              <span className="font-serif italic font-normal text-[#FF5436]">
                book &amp; papers.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#71717A] font-mono uppercase tracking-wider">
            01 INTERNATIONAL BOOK · 03 PEER-REVIEWED PAPERS
          </p>
        </div>

        {/* Featured 3D Book Showcase Card */}
        <article className="wop-card rounded-[32px] bg-[#121316] text-white p-7 sm:p-10 mb-8 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive 3D Rotating Hardcover Book */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div
                onClick={() => setBookFlipped(!bookFlipped)}
                className="relative cursor-pointer select-none"
                style={{ perspective: '1400px' }}
                title="Click to rotate 3D book"
              >
                <div
                  className="relative w-52 aspect-[4/5] transition-transform duration-700 ease-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: bookFlipped
                      ? 'rotateY(-32deg) rotateX(8deg) scale(1.04)'
                      : 'rotateY(-15deg) rotateX(4deg)',
                  }}
                >
                  {/* Layered White Paper Edge */}
                  <div
                    aria-hidden="true"
                    className="absolute top-2 bottom-2 -right-3 w-4 rounded-r bg-gradient-to-r from-zinc-200 via-white to-zinc-300"
                    style={{ transform: 'translateZ(-8px)' }}
                  />

                  {/* Book Cover */}
                  <div className="relative h-full w-full rounded-r-2xl bg-gradient-to-br from-zinc-900 via-[#18191E] to-black border-2 border-[#FF5436]/70 p-6 flex flex-col justify-between shadow-[20px_25px_50px_rgba(0,0,0,0.75)]">
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-400 border-b border-white/15 pb-2">
                      <span>ELIVA PRESS</span>
                      <span>TEXTBOOK</span>
                    </div>

                    <div className="my-4 space-y-2">
                      <span className="inline-block px-2 py-0.5 rounded-full bg-[#FF5436]/20 text-[#FF5436] font-mono text-[9px] font-bold">
                        MACHINE LEARNING
                      </span>
                      <div className="font-display text-3xl font-extrabold tracking-tight text-white leading-none">
                        Hello AI
                      </div>
                      <div className="text-xs text-zinc-300 leading-snug">
                        A Friendly Introduction to Machine Learning
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-white/15 font-mono text-[10px] text-amber-300 font-semibold">
                      ISBN 9999331718
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBookFlipped(!bookFlipped)}
                className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-[#FF5436] font-mono text-[10px] uppercase tracking-wider text-white transition-colors"
              >
                <RotateCw size={11} />
                <span>{bookFlipped ? 'Reset 3D View' : 'Flip 3D Cover'}</span>
              </button>
            </div>

            {/* Book Narrative */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#FF5436] text-white font-mono text-[11px] font-bold">
                  AUTHORED BOOK
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  ELIVA PRESS · ISBN 9999331718
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Hello AI: A Friendly Introduction to Machine Learning
              </h3>

              <p className="text-base text-zinc-300 leading-relaxed max-w-2xl">
                An accessible yet rigorous guide to machine learning paradigms—demystifying supervised regression, classification decision boundaries, clustering, and neural network foundations for students and first-time AI practitioners.
              </p>

              <div className="pt-2">
                <a
                  href="https://www.amazon.in/dp/9999331718"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#FF5436] text-[#121316] hover:text-white text-xs font-semibold transition-colors"
                >
                  <span>View on Amazon India (ISBN 9999331718)</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* 3 Peer-Reviewed Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {papersList.map((paper) => (
            <a
              key={paper.refCode}
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="wop-card group rounded-3xl p-6 bg-white flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-black/10 text-[#121316] font-bold">
                    {paper.refCode}
                  </span>
                  <span className="text-[#FF5436] font-semibold">{paper.venue}</span>
                </div>

                <h3 className="font-display text-xl font-extrabold text-[#121316] group-hover:text-[#FF5436] transition-colors leading-snug">
                  {paper.title}
                </h3>

                <p className="text-sm text-[#71717A] leading-relaxed">
                  {paper.note}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-black/[0.06] flex items-center justify-between font-mono text-xs text-[#121316] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <FileText size={13} className="text-[#FF5436]" />
                  Published {paper.year}
                </span>
                <ArrowUpRight
                  size={15}
                  className="text-[#71717A] group-hover:text-[#FF5436] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
