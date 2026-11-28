import React, { useState, useEffect } from 'react';
import { ArrowDownRight } from 'lucide-react';

interface BarSample {
  id: string;
  batch: string;
  heightPct: number;
  valueLabel: string;
  isOutlier?: boolean;
}

const anomalyBars: BarSample[] = [
  { id: 'B-01', batch: 'B01', heightPct: 36, valueLabel: '1.1σ' },
  { id: 'B-02', batch: 'B02', heightPct: 44, valueLabel: '1.3σ' },
  { id: 'B-03', batch: 'B03', heightPct: 31, valueLabel: '0.9σ' },
  { id: 'B-04', batch: 'B04', heightPct: 49, valueLabel: '1.5σ' },
  { id: 'B-05', batch: 'B05', heightPct: 93, valueLabel: '3.8σ', isOutlier: true },
  { id: 'B-06', batch: 'B06', heightPct: 39, valueLabel: '1.2σ' },
  { id: 'B-07', batch: 'B07', heightPct: 42, valueLabel: '1.3σ' },
];

const Hero: React.FC = () => {
  const [btechScore, setBtechScore] = useState(94.5);
  const [pubCount, setPubCount] = useState(4);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let frame = 0;
    const totalFrames = 28;
    setBtechScore(0);
    setPubCount(0);

    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setBtechScore(Number((94.5 * eased).toFixed(1)));
      setPubCount(Math.round(4 * eased));
      if (frame >= totalFrames) {
        clearInterval(timer);
        setBtechScore(94.5);
        setPubCount(4);
      }
    }, 24);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Working Paper Summary"
      className="py-12 sm:py-20 border-b-2 border-[#111827]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Top Working Paper Control Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-10 border-b border-[#C7C1B4] font-mono text-[11px] uppercase tracking-[0.14em] text-[#374151]">
          <div className="flex items-center gap-3">
            <span className="text-[#7A1F2B] font-bold">WP-REF // CAG-DA-2026</span>
            <span>·</span>
            <span>NEW DELHI, INDIA</span>
          </div>
          <div className="flex items-center gap-3">
            <span>STATUS:</span>
            <span className="verified-stamp">VERIFIED LEDGER</span>
          </div>
        </div>

        {/* Two-Column Audit Working Paper Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (7 cols): Large Condensed Grotesk Name & Positioning Line */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#7A1F2B] font-semibold">
              SUBJECT // DATA ANALYTICS &amp; REMOTE AUDIT
            </div>

            <h1
              className="font-display font-extrabold text-[#111827] tracking-[-0.04em] leading-[0.92] uppercase"
              style={{
                fontSize: 'clamp(4rem, 10vw, 7.25rem)',
              }}
            >
              Kasak
            </h1>

            <p
              className="font-display font-bold text-[#111827] tracking-[-0.025em] leading-[1.12]"
              style={{
                fontSize: 'clamp(1.75rem, 3.3vw, 2.65rem)',
              }}
            >
              I turn messy data into{' '}
              <span className="underline decoration-[#7A1F2B] decoration-[3px] underline-offset-4">
                audit-ready
              </span>{' '}
              insight.
            </p>

            <p className="text-[17px] leading-[1.6] text-[#1F2937] max-w-[62ch]">
              AI &amp; Data Science graduate working in data analytics and remote audit at the{' '}
              <strong className="font-semibold text-[#111827]">
                Office of the Comptroller &amp; Auditor General of India (CAG)
              </strong>
              . Also a published author and machine learning researcher.
            </p>

            {/* Count-Up Summary Strip */}
            <div className="grid grid-cols-3 border border-[#111827] bg-[#F4F1EA] divide-x divide-[#111827] max-w-xl">
              <div className="p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A1F2B] font-semibold">
                  B.TECH AI &amp; DS
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">
                  {btechScore.toFixed(1)}%
                </div>
              </div>

              <div className="p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A1F2B] font-semibold">
                  NATIONAL EXAMS
                </div>
                <div className="font-display text-lg sm:text-2xl font-extrabold text-[#111827] mt-1 leading-tight">
                  GATE &amp; NET
                </div>
              </div>

              <div className="p-3.5 sm:p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A1F2B] font-semibold">
                  PUBLICATIONS
                </div>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827] mt-1">
                  0{pubCount}
                </div>
              </div>
            </div>

            {/* Working Paper Anchor Links */}
            <div className="pt-2 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.12em]">
              <a
                href="#experience"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#111827] text-[#F4F1EA] hover:bg-[#7A1F2B] font-semibold transition-colors"
              >
                <span>INSPECT LEDGER (AUD-01)</span>
                <ArrowDownRight size={14} />
              </a>

              <a
                href="/Kasak_Resume.pdf"
                download="Kasak_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#7A1F2B] font-bold border-b-2 border-[#7A1F2B] pb-0.5 hover:bg-[#F2E205] hover:text-[#111827] transition-colors"
              >
                <span>DOWNLOAD DOSSIER (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column (5 cols): Mock Bar Chart "Fig. 1 — Anomaly detection, sample" */}
          <div className="lg:col-span-5 w-full">
            <figure
              aria-label="Fig. 1 — Anomaly detection, sample"
              className="border-2 border-[#111827] bg-[#F4F1EA] p-5 sm:p-6"
            >
              {/* Chart Header */}
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#111827] font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="font-bold text-[#111827]">EXHIBIT A // TELEMETRY SCAN</span>
                <span className="text-[#7A1F2B] font-semibold">Z-THRESHOLD &gt; 2.5σ</span>
              </div>

              {/* SVG / CSS Bar Chart with One Signal Yellow (#F2E205) Outlier Bar */}
              <div className="relative pt-8 pb-3 px-2 border-b border-[#111827]">
                {/* Horizontal Reference Threshold Line (Oxblood Dashed) */}
                <div
                  className="absolute left-0 right-0 border-t border-dashed border-[#7A1F2B] flex justify-end pr-1"
                  style={{ top: '36%' }}
                  aria-hidden="true"
                >
                  <span className="font-mono text-[9px] uppercase tracking-wider text-[#7A1F2B] bg-[#F4F1EA] px-1 -mt-2.5">
                    2.5σ LIMIT
                  </span>
                </div>

                {/* 7 Bars */}
                <div className="h-44 sm:h-48 flex items-end justify-between gap-2.5 sm:gap-3 pt-4">
                  {anomalyBars.map((bar) => (
                    <div
                      key={bar.id}
                      className="flex-1 h-full flex flex-col justify-end items-center group"
                    >
                      {/* Value tag on top of bar */}
                      <span
                        className={`font-mono text-[10px] mb-1.5 px-1 ${
                          bar.isOutlier
                            ? 'bg-[#7A1F2B] text-[#F4F1EA] font-bold'
                            : 'text-[#374151]'
                        }`}
                      >
                        {bar.valueLabel}
                      </span>

                      {/* Bar Column */}
                      <div
                        className={`w-full transition-all duration-300 ${
                          bar.isOutlier
                            ? 'bg-[#F2E205] border-2 border-[#111827]'
                            : 'bg-[#111827]/85 group-hover:bg-[#7A1F2B]'
                        }`}
                        style={{ height: `${bar.heightPct}%` }}
                        title={`${bar.batch}: ${bar.valueLabel}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* X-Axis Batch Labels */}
              <div className="flex items-center justify-between gap-2.5 sm:gap-3 pt-2 px-2 font-mono text-[10px] uppercase text-[#374151]">
                {anomalyBars.map((bar) => (
                  <div
                    key={bar.id}
                    className={`flex-1 text-center ${
                      bar.isOutlier ? 'text-[#7A1F2B] font-bold' : ''
                    }`}
                  >
                    {bar.batch}
                  </div>
                ))}
              </div>

              {/* Caption in IBM Plex Mono */}
              <figcaption className="mt-5 pt-3 border-t border-[#C7C1B4] font-mono text-xs text-[#111827] leading-relaxed">
                <div className="font-bold uppercase tracking-[0.1em] text-[#7A1F2B]">
                  Fig. 1 — Anomaly detection, sample
                </div>
                <div className="text-[11px] text-[#374151] mt-1">
                  Batch B05 flagged at 3.8σ variance (highlighted in signal yellow) via automated SQL &amp; KNIME validation pipeline.
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;