import React, { useState } from 'react';
import {
  ArrowDownRight,
  BookOpen,
  Sparkles,
  Activity,
  Award,
  Database,
  RotateCw,
  CheckCircle2,
  MapPin,
} from 'lucide-react';

interface BarSample {
  id: string;
  batch: string;
  heightPct: number;
  valueLabel: string;
  detail: string;
  isOutlier?: boolean;
}

const anomalyBars: BarSample[] = [
  { id: 'B-01', batch: 'B01', heightPct: 38, valueLabel: '1.1σ', detail: '1,420 NREGA records · Verified' },
  { id: 'B-02', batch: 'B02', heightPct: 46, valueLabel: '1.3σ', detail: '1,890 GeM records · Verified' },
  { id: 'B-03', batch: 'B03', heightPct: 33, valueLabel: '0.9σ', detail: '1,105 records · Verified' },
  { id: 'B-04', batch: 'B04', heightPct: 52, valueLabel: '1.5σ', detail: '2,040 records · Verified' },
  { id: 'B-05', batch: 'B05', heightPct: 94, valueLabel: '3.8σ', detail: '14 Procurement Anomalies Flagged', isOutlier: true },
  { id: 'B-06', batch: 'B06', heightPct: 41, valueLabel: '1.2σ', detail: '1,530 records · Verified' },
];

const Hero: React.FC = () => {
  const [activeBar, setActiveBar] = useState<BarSample>(anomalyBars[4]);
  const [activeCard, setActiveCard] = useState<number>(1);
  const [bookRotated, setBookRotated] = useState<boolean>(false);

  return (
    <section id="hero" aria-label="Introduction" className="pt-10 sm:pt-16 pb-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Top Availability & Location Pill (Wall of Portfolios Signature) */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/[0.08] shadow-sm text-xs font-medium text-[#121316]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Young Professional (Data Analytics) @ CAG of India</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F3EFEA] text-xs font-medium text-[#3F3F46]">
            <MapPin size={12} className="text-[#FF5436]" />
            <span>New Delhi, India</span>
          </div>
        </div>

        {/* Expressive Headline with Inline Craft Badges (Niharika / Dhiraj / Poorvi Style) */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1
            className="font-display font-extrabold text-[#121316] tracking-[-0.035em] leading-[1.08]"
            style={{ fontSize: 'clamp(2.35rem, 5.4vw, 4.35rem)' }}
          >
            Hi, I&apos;m{' '}
            <span className="relative inline-block text-[#FF5436]">
              Kasak
            </span>{' '}
            — I turn messy data into{' '}
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 mx-1 rounded-2xl bg-[#121316] text-white font-serif italic font-normal text-[0.88em] shadow-md align-middle -rotate-1">
              <Sparkles size={18} className="text-[#FF5436]" />
              audit-ready insight
            </span>{' '}
            &amp; build intelligent{' '}
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 mx-1 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-mono text-[0.55em] uppercase tracking-wider align-middle rotate-1">
              AI + SQL + GIS
            </span>{' '}
            systems.
          </h1>

          <p className="text-base sm:text-lg text-[#3F3F46] max-w-2xl mx-auto leading-relaxed">
            AI &amp; Data Science graduate (<strong className="text-[#121316]">94.5% aggregate</strong>) engineering automated audit pipelines at the{' '}
            <strong className="text-[#121316]">Office of the Comptroller &amp; Auditor General of India</strong>, published author of{' '}
            <em className="font-serif text-lg text-[#121316]">Hello AI</em>, and{' '}
            <strong className="text-[#121316]">GATE 2026 &amp; UGC NET</strong> qualified researcher.
          </p>

          {/* Primary CTAs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#121316] hover:bg-[#FF5436] text-white text-sm font-semibold transition-all shadow-[0_14px_30px_-8px_rgba(18,19,22,0.35)]"
            >
              <span>Explore Case Studies</span>
              <ArrowDownRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F3EFEA] text-[#121316] border border-black/10 text-sm font-semibold transition-all"
            >
              <span>Let&apos;s Collaborate</span>
            </a>
          </div>
        </div>

        {/* =====================================================================
            TACTILE 3D FAN-OUT POLAROID / INTERACTIVE CRAFT DECK
            (Inspired by Niharika Giria, Dhiraj Chouhan & Hardik Agarwal)
        ===================================================================== */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* CARD 01 (5 Cols): Dark Obsidian Interactive Telemetry Widget (Hardik Agarwal Style) */}
          <div
            onMouseEnter={() => setActiveCard(0)}
            className={`polaroid-card lg:col-span-5 rounded-3xl bg-[#121316] text-white p-6 sm:p-7 border border-white/10 shadow-2xl flex flex-col justify-between lg:-rotate-2 ${
              activeCard === 0 ? 'ring-2 ring-[#FF5436]' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pb-4 border-b border-white/10">
                <span className="inline-flex items-center gap-2 text-white font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#FF5436]" />
                  FIG. 1 // CAG AUDIT TELEMETRY
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-amber-300 text-[10px]">
                  Z &gt; 2.5σ
                </span>
              </div>

              {/* Interactive Mini Anomaly Chart */}
              <div className="mt-5 relative pt-5 pb-2">
                <div
                  className="absolute left-0 right-0 border-t border-dashed border-[#FF5436]/70 flex justify-end"
                  style={{ top: '34%' }}
                >
                  <span className="font-mono text-[9px] text-[#FF5436] bg-[#121316] px-1.5 -mt-2">
                    2.5σ THRESHOLD
                  </span>
                </div>

                <div className="h-36 flex items-end justify-between gap-2.5 pt-3">
                  {anomalyBars.map((bar) => {
                    const isSelected = activeBar.id === bar.id;
                    return (
                      <button
                        key={bar.id}
                        type="button"
                        onMouseEnter={() => setActiveBar(bar)}
                        onClick={() => setActiveBar(bar)}
                        className="flex-1 h-full flex flex-col justify-end items-center group focus:outline-none"
                      >
                        <span
                          className={`font-mono text-[9px] mb-1 px-1.5 py-0.5 rounded-full ${
                            bar.isOutlier
                              ? 'bg-[#FF5436] text-white font-bold'
                              : isSelected
                              ? 'bg-white/20 text-white'
                              : 'text-zinc-500'
                          }`}
                        >
                          {bar.valueLabel}
                        </span>
                        <div
                          className={`w-full rounded-t-xl transition-all duration-300 ${
                            bar.isOutlier
                              ? 'bg-gradient-to-t from-[#FF5436] to-amber-400 shadow-[0_0_20px_rgba(255,84,54,0.5)]'
                              : isSelected
                              ? 'bg-indigo-400'
                              : 'bg-zinc-800 hover:bg-zinc-600'
                          }`}
                          style={{ height: `${bar.heightPct}%` }}
                        />
                        <span className="font-mono text-[10px] text-zinc-400 mt-1.5">
                          {bar.batch}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 text-zinc-300">
                <Activity size={13} className="text-[#FF5436]" />
                <span>{activeBar.batch}: {activeBar.detail}</span>
              </div>
            </div>
          </div>

          {/* CARD 02 (4 Cols): Tactile 3D Book Card "Hello AI" (Niharika Giria Style) */}
          <div
            onMouseEnter={() => setActiveCard(1)}
            onClick={() => setBookRotated(!bookRotated)}
            className="polaroid-card lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#FFF6F3] via-white to-[#FEF3C7]/50 p-6 sm:p-7 border border-black/[0.08] shadow-xl flex flex-col justify-between cursor-pointer"
            style={{ perspective: '1200px' }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5436]/10 text-[#FF5436] font-mono text-[11px] font-semibold">
                <BookOpen size={12} />
                PUBLISHED AUTHOR
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#71717A]">
                <RotateCw size={11} />
                3D Flip
              </span>
            </div>

            {/* Interactive 3D Tilting Miniature Book */}
            <div className="my-5 flex justify-center">
              <div
                className="relative w-40 aspect-[4/5] rounded-r-2xl rounded-l-sm bg-[#121316] text-white p-4 flex flex-col justify-between shadow-[14px_18px_35px_rgba(18,19,22,0.28)] transition-transform duration-500"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: bookRotated
                    ? 'rotateY(-28deg) rotateX(8deg) scale(1.05)'
                    : 'rotateY(-12deg) rotateX(3deg)',
                }}
              >
                <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-widest text-zinc-400 border-b border-white/15 pb-1.5">
                  <span>ELIVA PRESS</span>
                  <span>ML BOOK</span>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold tracking-tight text-white leading-none">
                    Hello AI
                  </div>
                  <div className="text-[10px] text-zinc-300 mt-1 leading-snug">
                    A Friendly Introduction to Machine Learning
                  </div>
                </div>
                <div className="font-mono text-[9px] text-[#FF5436] font-semibold pt-1.5 border-t border-white/15">
                  ISBN 9999331718
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/[0.06]">
              <div>
                <div className="font-display font-bold text-sm text-[#121316]">
                  Hello AI — Textbook
                </div>
                <div className="font-mono text-[11px] text-[#71717A]">
                  Available on Amazon India
                </div>
              </div>
              <a
                href="https://www.amazon.in/dp/9999331718"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-3 py-1.5 rounded-full bg-[#121316] hover:bg-[#FF5436] text-white font-mono text-[10px] uppercase font-semibold transition-colors"
              >
                Amazon ↗
              </a>
            </div>
          </div>

          {/* CARD 03 (3 Cols): Merit & Credentials Passport Sticker Card (Dhiraj / Poorvi Style) */}
          <div
            onMouseEnter={() => setActiveCard(2)}
            className="polaroid-card lg:col-span-3 rounded-3xl bg-white p-6 sm:p-7 border border-black/[0.08] shadow-xl flex flex-col justify-between lg:rotate-2"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 font-mono text-[11px] font-semibold">
                <Award size={12} />
                CREDENTIALS
              </span>
              <span className="font-mono text-[11px] text-emerald-600 font-bold">
                VERIFIED
              </span>
            </div>

            <div className="my-5 space-y-4">
              <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-black/[0.06]">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                  B.TECH AI &amp; DATA SCIENCE
                </div>
                <div className="font-display text-3xl font-extrabold text-[#121316] mt-0.5">
                  94.5%
                </div>
                <div className="text-xs text-[#3F3F46]">GGSIPU · Distinction</div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#121316]">
                  <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
                  <span>GATE 2026 Qualified (DA)</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#121316]">
                  <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0" />
                  <span>UGC NET Qualified (CS)</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#121316]">
                  <Database size={14} className="text-indigo-600 flex-shrink-0" />
                  <span>1 Book + 3 Research Papers</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-black/[0.06] font-mono text-[11px] text-[#71717A]">
              EPAM Scholar · 150+ Students Mentored
            </div>
          </div>
        </div>
      </div>

      {/* Craft Marquee Strip */}
      <div className="mt-16 border-y border-black/[0.08] bg-white/70 py-3.5 overflow-hidden">
        <div className="animate-marquee font-mono text-xs uppercase tracking-[0.18em] text-[#3F3F46] flex items-center gap-8">
          <span>REMOTE AUDIT ANALYTICS @ CAG</span>
          <span className="text-[#FF5436]">✦</span>
          <span>KNIME &amp; AWS S3 ETL PIPELINES</span>
          <span className="text-[#FF5436]">✦</span>
          <span>GEOPANDAS SPATIAL INTELLIGENCE</span>
          <span className="text-[#FF5436]">✦</span>
          <span>AUTHOR OF &ldquo;HELLO AI&rdquo; (ISBN 9999331718)</span>
          <span className="text-[#FF5436]">✦</span>
          <span>GATE 2026 &amp; UGC NET QUALIFIED</span>
          <span className="text-[#FF5436]">✦</span>
          <span>94.5% B.TECH AI &amp; DATA SCIENCE</span>
          <span className="text-[#FF5436]">✦</span>
          <span>REMOTE AUDIT ANALYTICS @ CAG</span>
          <span className="text-[#FF5436]">✦</span>
          <span>KNIME &amp; AWS S3 ETL PIPELINES</span>
          <span className="text-[#FF5436]">✦</span>
          <span>GEOPANDAS SPATIAL INTELLIGENCE</span>
          <span className="text-[#FF5436]">✦</span>
          <span>AUTHOR OF &ldquo;HELLO AI&rdquo; (ISBN 9999331718)</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;