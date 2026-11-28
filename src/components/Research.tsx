import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface PaperRow {
  index: string;
  title: string;
  venue: string;
  details: string;
  year: string;
  url: string;
}

const journalPapers: PaperRow[] = [
  {
    index: '01',
    title: 'Nutricaree: Bridging Nutrition Science and Digital Wellness',
    venue: 'IJEDR',
    details: 'Volume 13, Issue 4 — Computational Dietetics & Digital Health',
    year: '2025',
    url: 'https://www.ijedr.org/',
  },
  {
    index: '02',
    title: 'Data Science Solutions for Next Generation Cities',
    venue: 'IJPREMS',
    details: 'Vol. 04, Issue 11, pp. 928–930 — Smart City Sensor Telemetry',
    year: '2024',
    url: 'https://www.ijprems.com/',
  },
  {
    index: '03',
    title: 'Image to Pencil Recognition using Machine Learning and OpenCV',
    venue: "NCBISF'24",
    details: 'National Conference — Computer Vision & Edge Classification',
    year: '2024',
    url: 'https://github.com/jyotirana2005/Image-to-Pencil-Recognition-Using-ML-OpenCV',
  },
];

const Research: React.FC = () => {
  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="py-20 sm:py-28 border-b border-[var(--border-hairline)]"
    >
      {/* Hidden anchor alias for #research links */}
      <div id="research" className="sr-only" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="pb-10 border-b border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#E4472B] font-semibold mb-2">
              03 — WRITING &amp; PUBLICATIONS
            </div>
            <h2
              id="writing-heading"
              className="font-serif text-4xl sm:text-5xl font-normal text-[var(--text-primary)] tracking-[-0.025em]"
            >
              Authored Book &amp; Papers.
            </h2>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
            1 MONOGRAPH · 3 PEER-REVIEWED PAPERS
          </div>
        </div>

        {/* 1. Featured Mustard Book Block ("Hello AI") with Typeset Mock Book Cover */}
        <div className="my-12 bg-[#E8B33B] text-[#141414] border border-[#141414] p-7 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Editorial Monograph Details (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
                <span className="px-2.5 py-1 bg-[#141414] text-[#F3EDE2] font-semibold">
                  FEATURED BOOK
                </span>
                <span className="text-[#141414]/80 font-medium">
                  ELIVA PRESS · ISBN 9999331718
                </span>
              </div>

              <h3
                className="font-serif font-normal text-[#141414] tracking-[-0.025em] leading-[1.06]"
                style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.35rem)' }}
              >
                Hello AI: A Friendly Introduction to Machine Learning
              </h3>

              <p className="text-[17.5px] leading-[1.62] text-[#141414]/90 max-w-[62ch]">
                An accessible monograph introducing foundational machine learning paradigms, supervised regression, clustering geometry, and neural network intuition for students and practitioners.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#141414]/25 font-mono text-xs">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.14em] text-[#141414]/70">
                    AUTHOR
                  </div>
                  <div className="font-semibold text-[#141414] mt-0.5">Kasak</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.14em] text-[#141414]/70">
                    PUBLISHER
                  </div>
                  <div className="font-semibold text-[#141414] mt-0.5">Eliva Press</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.14em] text-[#141414]/70">
                    ISBN-10
                  </div>
                  <div className="font-semibold text-[#141414] mt-0.5">9999331718</div>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.14em]">
                <a
                  href="https://www.amazon.in/dp/9999331718"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#141414] text-[#F3EDE2] hover:bg-[#E4472B] hover:text-white font-semibold transition-colors"
                >
                  <span>Order on Amazon</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="https://www.elivapress.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#141414] border-b border-[#141414] pb-0.5 hover:opacity-75 transition-opacity font-semibold"
                >
                  <span>Eliva Press Catalog</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Right Column: Typeset Literary Mock Book Cover (5 cols) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[290px] bg-[#F3EDE2] text-[#141414] border-2 border-[#141414] p-6 flex flex-col justify-between aspect-[3/4] relative">
                {/* Spine rule on left edge of cover */}
                <div
                  className="absolute top-0 bottom-0 left-3 w-[1px] bg-[#141414]/30"
                  aria-hidden="true"
                />

                <div className="pl-3 space-y-2">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8577] border-b border-[#141414]/20 pb-2">
                    <span>ELIVA PRESS</span>
                    <span>MONOGRAPH</span>
                  </div>
                  <div className="pt-3 font-serif text-4xl leading-[0.95] tracking-tight text-[#141414]">
                    Hello <span className="italic text-[#E4472B]">AI</span>.
                  </div>
                  <div className="font-serif text-base leading-snug text-[#141414]/85 pt-1">
                    A Friendly Introduction to Machine Learning
                  </div>
                </div>

                {/* Geometric diagram motif in center of book cover */}
                <div className="pl-3 my-4 py-4 border-y border-[#141414]/20 flex items-center justify-between font-mono text-[10px] text-[#8A8577]">
                  <span>f(x) = wx + b</span>
                  <span className="w-2.5 h-2.5 bg-[#E4472B] inline-block" />
                  <span>∇L(θ) → 0</span>
                </div>

                <div className="pl-3 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                  <div>
                    <div className="text-[#8A8577]">AUTHOR</div>
                    <div className="font-semibold text-[#141414] text-xs mt-0.5">KASAK</div>
                  </div>
                  <div className="text-right text-[#8A8577]">
                    <div>ISBN</div>
                    <div className="text-[#141414] font-medium mt-0.5">9999331718</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Journal & Conference Papers Listed in a Clean Editorial Table */}
        <div className="mt-14">
          <div className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted-readable)] mb-4">
            JOURNAL &amp; CONFERENCE PROCEEDINGS
          </div>

          <div className="overflow-x-auto border-t border-[var(--border-hairline)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted-readable)]">
                  <th className="py-3.5 pr-4 font-normal w-16">NO.</th>
                  <th className="py-3.5 px-4 font-normal">PUBLICATION TITLE</th>
                  <th className="py-3.5 px-4 font-normal w-36">VENUE</th>
                  <th className="py-3.5 px-4 font-normal w-24">YEAR</th>
                  <th className="py-3.5 pl-4 font-normal text-right w-28">INDEX</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {journalPapers.map((paper) => (
                  <tr
                    key={paper.index}
                    className="group hover:bg-[var(--bg-surface)]/50 transition-colors"
                  >
                    <td className="py-5 pr-4 font-mono text-xs text-[#8A8577] align-top">
                      {paper.index}
                    </td>
                    <td className="py-5 px-4 align-top">
                      <div className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] group-hover:text-[#E4472B] transition-colors leading-snug">
                        {paper.title}
                      </div>
                      <div className="font-mono text-xs text-[var(--text-muted-readable)] mt-1">
                        {paper.details}
                      </div>
                    </td>
                    <td className="py-5 px-4 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text-primary)] font-semibold align-top">
                      {paper.venue}
                    </td>
                    <td className="py-5 px-4 font-mono text-xs text-[var(--text-muted-readable)] align-top">
                      {paper.year}
                    </td>
                    <td className="py-5 pl-4 font-mono text-xs text-right align-top">
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 uppercase tracking-[0.12em] text-[#E4472B] hover:underline font-semibold"
                      >
                        <span>Paper</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;
