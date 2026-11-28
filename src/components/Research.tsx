import React from 'react';
import { ArrowUpRight } from 'lucide-react';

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
  return (
    <section
      id="publications"
      aria-labelledby="aud-03-heading"
      className="py-16 sm:py-24 border-b-2 border-[#111827]"
    >
      {/* Hidden anchor aliases for smooth compatibility */}
      <div id="writing" className="sr-only" aria-hidden="true" />
      <div id="research" className="sr-only" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Section Reference Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 mb-10 border-b-2 border-[#111827]">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A1F2B] font-bold">
              REF // AUD-03
            </div>
            <h2
              id="aud-03-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-[-0.03em] uppercase mt-1"
            >
              AUD-03 Publications
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#374151]">
            VERIFIED BIBLIOGRAPHY // 04 WORKS
          </div>
        </div>

        {/* 1. Featured Entry at Top: Book "Hello AI" with Ink-Colored Cover Block */}
        <article className="border-2 border-[#111827] bg-[#F4F1EA] p-6 sm:p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Simple Cover Block in Ink Color (#111827) */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="w-full max-w-[270px] bg-[#111827] text-[#F4F1EA] border-2 border-[#111827] p-6 flex flex-col justify-between aspect-[4/5]">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#F4F1EA]/70 border-b border-[#F4F1EA]/20 pb-2">
                  <span>MONOGRAPH // PUB-01</span>
                  <span>BOOK</span>
                </div>

                <div className="my-6 space-y-2">
                  <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F4F1EA] leading-none">
                    Hello AI
                  </div>
                  <div className="font-sans text-sm text-[#F4F1EA]/85 leading-snug">
                    A Friendly Introduction to Machine Learning
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F4F1EA]/20 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F2E205]">
                  Eliva Press, ISBN 9999331718
                </div>
              </div>
            </div>

            {/* Right Ledger Description & VERIFIED Stamp */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7A1F2B] font-bold">
                  PUB-01 // AUTHORED TEXTBOOK
                </span>
                {/* Small VERIFIED Stamp (Rotated 2deg, Oxblood Border, Mono Text) */}
                <span className="verified-stamp">VERIFIED</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-[-0.025em]">
                Hello AI: A Friendly Introduction to Machine Learning
              </h3>

              <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#111827] font-semibold">
                PUBLISHER: ELIVA PRESS · ISBN: 9999331718 · AUTHOR: KASAK
              </div>

              <p className="font-sans text-[17px] leading-[1.6] text-[#1F2937] max-w-[64ch]">
                Foundational machine learning textbook covering supervised regression, classification boundaries, unsupervised clustering, and neural network intuition for students and practitioners.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.12em]">
                <a
                  href="https://www.amazon.in/dp/9999331718"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#7A1F2B] font-bold border-b-2 border-[#7A1F2B] pb-0.5 hover:bg-[#F2E205] hover:text-[#111827] transition-colors"
                >
                  <span>AMAZON CATALOG (ISBN 9999331718)</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* 2. Journal & Conference Papers List — Each with a Small Rotated VERIFIED Stamp */}
        <div className="border-2 border-[#111827] bg-[#F4F1EA] divide-y divide-[#111827]">
          {papersList.map((paper) => (
            <article
              key={paper.refCode}
              className="group p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#ECE7DC]/60 transition-colors"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.12em]">
                  <span className="text-[#7A1F2B] font-bold">{paper.refCode}</span>
                  <span>·</span>
                  <span className="font-bold text-[#111827]">{paper.venue}</span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111827] group-hover:text-[#7A1F2B] transition-colors tracking-tight">
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-baseline gap-2"
                  >
                    <span>{paper.title}</span>
                    <ArrowUpRight size={15} className="text-[#7A1F2B] flex-shrink-0" />
                  </a>
                </h3>

                <p className="font-sans text-[16px] text-[#374151] leading-[1.55]">
                  {paper.note}
                </p>
              </div>

              <div className="flex items-center gap-4 self-start md:self-center flex-shrink-0">
                <span className="verified-stamp-plain">VERIFIED</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;
