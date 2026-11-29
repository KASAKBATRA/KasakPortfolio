import React, { useState, useEffect } from 'react';
import { ArrowDownRight, Terminal, Cpu, Sparkles, Activity, Download } from 'lucide-react';

interface BarSample {
  id: string;
  batch: string;
  heightPct: number;
  valueLabel: string;
  records: string;
  isOutlier?: boolean;
}

const anomalyBars: BarSample[] = [
  { id: 'B-01', batch: 'B01', heightPct: 36, valueLabel: '1.1σ', records: '1,420 rows · CLEAN' },
  { id: 'B-02', batch: 'B02', heightPct: 44, valueLabel: '1.3σ', records: '1,890 rows · CLEAN' },
  { id: 'B-03', batch: 'B03', heightPct: 31, valueLabel: '0.9σ', records: '1,105 rows · CLEAN' },
  { id: 'B-04', batch: 'B04', heightPct: 49, valueLabel: '1.5σ', records: '2,040 rows · CLEAN' },
  { id: 'B-05', batch: 'B05', heightPct: 93, valueLabel: '3.8σ', records: '14 FLAGGED ANOMALIES', isOutlier: true },
  { id: 'B-06', batch: 'B06', heightPct: 39, valueLabel: '1.2σ', records: '1,530 rows · CLEAN' },
  { id: 'B-07', batch: 'B07', heightPct: 42, valueLabel: '1.3σ', records: '1,680 rows · CLEAN' },
];

const Hero: React.FC = () => {
  const [btechScore, setBtechScore] = useState(94.5);
  const [pubCount, setPubCount] = useState(4);
  const [selectedBar, setSelectedBar] = useState<BarSample>(anomalyBars[4]);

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
    <section id="hero" aria-label="AI & Audit Telemetry Hero" className="p-6 sm:p-10">
      {/* Top Tech Telemetry Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 border-b border-slate-200 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-600">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
          <span className="text-indigo-600 font-bold">NODE // CAG-DA-2026</span>
          <span>·</span>
          <span>NEW DELHI, INDIA</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="verified-stamp">
            <Sparkles size={11} />
            AI &amp; AUDIT TELEMETRY ONLINE
          </span>
        </div>
      </div>

      {/* Two-Column 3D Tech Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start">
        {/* Left Column (7 cols): Identity, Headline, 3D Stat Cards, CTA */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 font-mono text-xs uppercase tracking-[0.14em] text-indigo-700 font-semibold">
            <Cpu size={13} className="text-cyan-600" />
            <span>AI &amp; DATA SCIENCE ENGINEER · REMOTE AUDIT @ CAG</span>
          </div>

          <h1
            className="font-display font-extrabold text-slate-900 tracking-[-0.04em] leading-[0.95]"
            style={{
              fontSize: 'clamp(3.6rem, 8.5vw, 6.4rem)',
            }}
          >
            Kasak
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
              .
            </span>
          </h1>

          <p
            className="font-display font-bold text-slate-800 tracking-[-0.025em] leading-[1.15]"
            style={{
              fontSize: 'clamp(1.65rem, 3.1vw, 2.45rem)',
            }}
          >
            I turn messy data into{' '}
            <span className="px-2 py-0.5 rounded-lg bg-gradient-to-r from-indigo-600/10 to-cyan-500/15 text-indigo-700 border border-indigo-300/70">
              audit-ready
            </span>{' '}
            insight.
          </p>

          <p className="text-[17px] leading-[1.65] text-slate-600 max-w-[62ch]">
            B.Tech graduate in Artificial Intelligence &amp; Data Science working in data analytics and remote audit at the{' '}
            <strong className="font-semibold text-slate-900">
              Office of the Comptroller &amp; Auditor General of India (CAG)
            </strong>
            . Published machine learning author (<em>Hello AI</em>) and researcher building automated SQL, Python &amp; KNIME anomaly engines.
          </p>

          {/* 3D Interactive Tilt Stat Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-2xl">
            <div className="tech-card-3d rounded-xl p-4 bg-gradient-to-br from-white to-indigo-50/60 border border-indigo-200/90">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-600 font-bold">
                01 // B.TECH AI &amp; DS
              </div>
              <div className="font-display text-3xl font-extrabold text-slate-900 mt-1">
                {btechScore.toFixed(1)}%
              </div>
              <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                GGSIPU Distinction
              </div>
            </div>

            <div className="tech-card-3d rounded-xl p-4 bg-gradient-to-br from-white to-cyan-50/60 border border-cyan-200/90">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-700 font-bold">
                02 // NATIONAL EXAMS
              </div>
              <div className="font-display text-2xl font-extrabold text-slate-900 mt-1">
                GATE &amp; NET
              </div>
              <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                GATE 2026 (DA) · UGC NET
              </div>
            </div>

            <div className="tech-card-3d rounded-xl p-4 bg-gradient-to-br from-white to-indigo-50/60 border border-indigo-200/90">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-600 font-bold">
                03 // PUBLICATIONS
              </div>
              <div className="font-display text-3xl font-extrabold text-slate-900 mt-1">
                0{pubCount} Works
              </div>
              <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                1 ML Book · 3 Papers
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.12em]">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:from-indigo-500 hover:to-cyan-500 font-bold shadow-[0_10px_25px_-5px_rgba(79,70,229,0.4)] transition-all"
            >
              <span>FLIP TO EXPERIENCE (SLIDE 02)</span>
              <ArrowDownRight size={15} />
            </a>

            <a
              href="/Kasak_Resume.pdf"
              download="Kasak_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-bold hover:border-indigo-500 hover:text-indigo-600 transition-colors"
            >
              <Download size={14} />
              <span>DOWNLOAD RESUME (PDF)</span>
            </a>
          </div>
        </div>

        {/* Right Column (5 cols): 3D Dark Sapphire Telemetry Terminal + Fig. 1 Interactive Anomaly Chart */}
        <div className="lg:col-span-5 w-full">
          <figure
            aria-label="Fig. 1 — Anomaly detection, sample"
            className="tech-card-3d rounded-2xl bg-slate-900 text-slate-100 border border-indigo-500/40 shadow-[0_25px_60px_-15px_rgba(15,23,42,0.5)] overflow-hidden"
          >
            {/* Terminal Window Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-950/90 border-b border-slate-800 font-mono text-[11px]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-1.5 text-cyan-300 font-semibold flex items-center gap-1.5">
                  <Terminal size={12} />
                  cag_audit_pipeline.py
                </span>
              </div>
              <span className="text-amber-300 font-bold">Z &gt; 2.5σ</span>
            </div>

            {/* Live Simulated Code Telemetry Snippet */}
            <div className="px-4 py-3 bg-slate-950/50 border-b border-slate-800 font-mono text-[11px] space-y-1 text-slate-300">
              <div>
                <span className="text-indigo-400">&gt;&gt;&gt;</span>{' '}
                <span className="text-cyan-300">knime_etl</span>.scan_procurement(dataset=
                <span className="text-amber-300">'GeM_NREGA_2026'</span>)
              </div>
              <div className="text-emerald-400 flex items-center justify-between">
                <span>[OK] 11,085 records reconciled via AWS S3</span>
                <span className="text-amber-300 font-bold">1 OUTLIER</span>
              </div>
            </div>

            {/* Interactive 3D Bar Chart: Fig. 1 — Anomaly detection, sample */}
            <div className="p-5">
              <div className="relative pt-7 pb-3 px-2 border-b border-slate-800">
                {/* 2.5σ Threshold Laser Line */}
                <div
                  className="absolute left-0 right-0 border-t border-dashed border-rose-400/80 flex justify-end pr-1"
                  style={{ top: '34%' }}
                  aria-hidden="true"
                >
                  <span className="font-mono text-[9px] uppercase tracking-wider text-rose-300 bg-slate-900 px-1.5 -mt-2.5">
                    2.5σ AUDIT LIMIT
                  </span>
                </div>

                {/* 7 Interactive 3D Bars */}
                <div className="h-44 flex items-end justify-between gap-2.5 pt-4">
                  {anomalyBars.map((bar) => {
                    const isSelected = selectedBar.id === bar.id;
                    return (
                      <button
                        type="button"
                        key={bar.id}
                        onMouseEnter={() => setSelectedBar(bar)}
                        onClick={() => setSelectedBar(bar)}
                        className="flex-1 h-full flex flex-col justify-end items-center group focus:outline-none"
                      >
                        <span
                          className={`font-mono text-[10px] mb-1.5 px-1.5 py-0.5 rounded ${
                            bar.isOutlier
                              ? 'bg-amber-400 text-slate-950 font-extrabold shadow-[0_0_12px_rgba(251,191,36,0.7)]'
                              : isSelected
                              ? 'bg-cyan-500/30 text-cyan-200 font-bold'
                              : 'text-slate-400'
                          }`}
                        >
                          {bar.valueLabel}
                        </span>

                        <div
                          className={`w-full rounded-t-md transition-all duration-300 ${
                            bar.isOutlier
                              ? 'bg-gradient-to-t from-amber-500 via-amber-400 to-yellow-300 shadow-[0_0_20px_rgba(251,191,36,0.55)] border border-yellow-200'
                              : isSelected
                              ? 'bg-gradient-to-t from-indigo-500 to-cyan-400 shadow-[0_0_14px_rgba(6,182,212,0.4)]'
                              : 'bg-gradient-to-t from-indigo-900/90 to-indigo-500/70 hover:to-cyan-400'
                          }`}
                          style={{ height: `${bar.heightPct}%` }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* X-Axis Labels */}
              <div className="flex items-center justify-between gap-2.5 pt-2 px-2 font-mono text-[10px] uppercase text-slate-400">
                {anomalyBars.map((bar) => (
                  <div
                    key={bar.id}
                    className={`flex-1 text-center ${
                      bar.isOutlier ? 'text-amber-300 font-bold' : ''
                    }`}
                  >
                    {bar.batch}
                  </div>
                ))}
              </div>

              {/* Live Selected Bar Telemetry Readout */}
              <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <Activity size={14} className={selectedBar.isOutlier ? 'text-amber-400' : 'text-cyan-400'} />
                  <span className="text-slate-300 font-bold">{selectedBar.batch}:</span>
                  <span className={selectedBar.isOutlier ? 'text-amber-300 font-bold' : 'text-cyan-300'}>
                    {selectedBar.records}
                  </span>
                </div>
                <span className="text-slate-400">{selectedBar.valueLabel}</span>
              </div>

              {/* Figure Caption */}
              <figcaption className="mt-3 pt-3 border-t border-slate-800/90 font-mono text-xs text-slate-300 leading-relaxed">
                <div className="font-bold uppercase tracking-[0.1em] text-cyan-300">
                  Fig. 1 — Anomaly detection, sample
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Hover or tap bars to inspect batch telemetry. Batch B05 flagged at 3.8σ variance via SQL &amp; KNIME pipeline.
                </div>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;