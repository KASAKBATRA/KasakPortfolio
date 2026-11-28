import React, { useState, useEffect } from 'react';
import { Eye, X, ArrowUpRight } from 'lucide-react';

interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
  note?: string;
  file?: string;
}

const certificates: CertificateItem[] = [
  {
    title: 'GATE 2026 Qualified',
    issuer: 'National GATE Committee',
    year: '2026',
    note: 'AI & Data Science'
  },
  {
    title: 'UGC NET Qualified',
    issuer: 'National Testing Agency (NTA)',
    year: '2026',
    note: 'Computer Science Applications'
  },
  {
    title: 'Business Analytics & Data Mining with R',
    issuer: 'NPTEL (IIT Kharagpur)',
    year: '2025',
    note: 'Top 2% Elite',
    file: '/cert 1.png'
  },
  {
    title: 'Data Analytics with Python',
    issuer: 'NPTEL',
    year: '2024',
    file: '/cert 2.png'
  },
  {
    title: 'IBM Summer Training',
    issuer: 'IBM',
    year: '2024',
    note: 'ML, DL, Generative AI & IBM Cloud',
    file: '/cert 3.jpeg'
  },
  {
    title: 'Discrete Mathematics',
    issuer: 'NPTEL',
    year: '2023',
    file: '/cert 4.png'
  },
  {
    title: 'EPAM Scholar',
    issuer: 'EPAM Systems',
    year: '2024–25',
    note: 'Academic Excellence in AI'
  }
];

const galleryPhotos = [
  {
    src: '/ach3.jpg',
    title: 'Graphics Head · National Service Scheme (NSS)',
    caption: 'Directed visual design & social outreach campaigns'
  },
  {
    src: '/ach5-1.jpg',
    title: 'NSS Civic Impact & Leadership',
    caption: 'Multi-state welfare & student design initiatives'
  },
  {
    src: '/ach1.jpeg',
    title: 'Codeveda Hackathon Mentor',
    caption: 'Mentored 15+ engineering teams in algorithmic problem solving'
  },
  {
    src: '/ach2.png',
    title: 'Academic Excellence & Recognition',
    caption: 'Distinction honors in Artificial Intelligence & Data Science'
  }
];

const Education: React.FC = () => {
  const [modalImage, setModalImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalImage(null);
    };
    if (modalImage) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalImage]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-32 sm:py-48 border-t border-[var(--border-hairline)] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        
        {/* Expansive Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-[0.25em] text-[#ff6a2b] mb-4 flex items-center gap-3">
              <span>05 / ACADEMIC PEDIGREE &amp; BEYOND</span>
              <span className="h-[1px] w-12 bg-[#ff6a2b]" />
              <span className="text-[var(--text-muted)]">CREDENTIALS &amp; LEADERSHIP</span>
            </div>
            <h2
              id="education-heading"
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[var(--text-primary)] tracking-tight leading-[0.95]"
            >
              Scholastic Distinction &amp; <br />
              <span className="italic font-normal text-[#ff6a2b]">Civic Leadership</span>.
            </h2>
          </div>

          <p className="lg:col-span-4 font-mono text-xs text-[var(--text-secondary)] leading-relaxed">
            Consistent academic excellence paired with national benchmark qualifications, hackathon mentorship, and community design leadership.
          </p>
        </div>

        {/* Part 1: Open Architectural Academic Milestones (3 Spacious Columns without cramped boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-4">
          <div className="space-y-4 border-l-2 border-[#ff6a2b] pl-6">
            <div className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b] font-semibold">
              2022 – 2026 · UNIVERSITY DEGREE
            </div>
            <div className="font-serif text-5xl sm:text-6xl font-light text-[var(--text-primary)]">
              94.5<span className="text-[#ff6a2b]">%</span>
            </div>
            <h3 className="font-serif text-2xl text-[var(--text-primary)]">
              B.Tech in Artificial Intelligence &amp; Data Science
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Dr. Akhilesh Das Gupta Institute of Professional Studies (GGSIPU). Distinction across deep learning, statistical mathematics, and distributed databases.
            </p>
          </div>

          <div className="space-y-4 border-l border-[var(--border-hairline)] pl-6">
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              2022 · SENIOR SECONDARY
            </div>
            <div className="font-serif text-5xl sm:text-6xl font-light text-[var(--text-primary)]">
              89.0<span className="text-[#2dd4bf]">%</span>
            </div>
            <h3 className="font-serif text-2xl text-[var(--text-primary)]">
              CBSE Class XII
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Central Board of Secondary Education. Quantitative focus in Physics, Chemistry, Mathematics, and Computer Science.
            </p>
          </div>

          <div className="space-y-4 border-l border-[var(--border-hairline)] pl-6">
            <div className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
              2020 · SECONDARY
            </div>
            <div className="font-serif text-5xl sm:text-6xl font-light text-[var(--text-primary)]">
              84.0<span className="text-[var(--text-muted)]">%</span>
            </div>
            <h3 className="font-serif text-2xl text-[var(--text-primary)]">
              CBSE Class X
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Central Board of Secondary Education. Foundational distinction in mathematics, sciences, and literature.
            </p>
          </div>
        </div>

        {/* Part 2: Spacious Editorial Honors & Certificates Ledger */}
        <div className="p-8 sm:p-12 rounded-3xl bg-white/90 dark:bg-[#141310]/85 backdrop-blur-xl border border-[var(--border-hairline)] shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[var(--border-hairline)]">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b] font-semibold">
                VERIFIED CREDENTIALS
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[var(--text-primary)] mt-1">
                National Qualifications &amp; Certifications
              </h3>
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Click any credential with a preview to inspect certificate
            </span>
          </div>

          <div className="divide-y divide-[var(--border-hairline)]">
            {certificates.map((cert, idx) => (
              <div
                key={cert.title}
                onClick={() => cert.file && setModalImage({ src: cert.file, title: cert.title })}
                className={`py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group transition-colors ${
                  cert.file ? 'cursor-pointer hover:text-[#ff6a2b]' : ''
                }`}
              >
                <div className="flex items-start sm:items-center gap-5">
                  <span className="font-mono text-xs text-[var(--text-muted)] w-6">
                    0{idx + 1}
                  </span>

                  {cert.file && (
                    <div className="w-16 h-11 rounded-lg overflow-hidden border border-[var(--border-hairline)] flex-shrink-0 bg-[#0e0d0b]">
                      <img
                        src={cert.file}
                        alt={cert.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div>
                    <h4 className="font-serif text-xl sm:text-2xl text-[var(--text-primary)] group-hover:text-[#ff6a2b] transition-colors">
                      {cert.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-secondary)] mt-1">
                      <span>{cert.issuer}</span>
                      {cert.note && (
                        <>
                          <span>·</span>
                          <span className="text-[#ff6a2b] font-semibold">{cert.note}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center font-mono text-xs">
                  <span className="text-[var(--text-muted)]">{cert.year}</span>
                  {cert.file && (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-hairline)] group-hover:border-[#ff6a2b] text-[var(--text-primary)] group-hover:text-[#ff6a2b] transition-colors">
                      <Eye size={12} />
                      <span>Inspect</span>
                      <ArrowUpRight size={12} />
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Beyond Work Editorial Photo Filmstrip (Open, Gallery-Style) */}
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-[#ff6a2b] font-semibold">
                BEYOND THE TERMINAL
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl font-light text-[var(--text-primary)] mt-2">
                Mentorship, Design &amp; <span className="italic text-[#ff6a2b]">Community</span>.
              </h3>
            </div>
            <p className="font-mono text-xs text-[var(--text-secondary)] max-w-md">
              Graphics Head at National Service Scheme (NSS), Codeveda Hackathon Mentor (15+ teams), and Volunteer at Khelo India Para Games.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryPhotos.map((photo) => (
              <div
                key={photo.src}
                onClick={() => setModalImage({ src: photo.src, title: photo.title })}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#141310] border border-[var(--border-hairline)] hover:border-[#ff6a2b] transition-all duration-500 shadow-xl flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0e0d0b]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white font-mono text-[10px] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye size={11} className="text-[#ff6a2b]" />
                    <span>Expand</span>
                  </div>
                </div>
                <div className="p-5 space-y-1.5">
                  <h4 className="font-serif text-lg text-[var(--text-primary)] group-hover:text-[#ff6a2b] transition-colors leading-snug">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal for Certificates & Photos */}
        {modalImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setModalImage(null)}
          >
            <div
              className="bg-white dark:bg-[#141310] border border-[var(--border-hairline)] rounded-3xl max-w-3xl w-full p-4 sm:p-6 overflow-hidden relative shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)] mb-4">
                <h4 id="modal-title" className="font-serif text-xl text-[var(--text-primary)]">
                  {modalImage.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setModalImage(null)}
                  className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[#ff6a2b] transition-colors"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="max-h-[75vh] overflow-auto flex items-center justify-center bg-[#0e0d0b] rounded-2xl p-2">
                <img
                  src={modalImage.src}
                  alt={modalImage.title}
                  className="max-h-[70vh] w-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Education;
