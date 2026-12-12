import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, BookOpen, Check, Copy, Mail, Menu, X } from 'lucide-react';
import ScrollProgressBar from '../components/ScrollProgressBar';

gsap.registerPlugin(ScrollTrigger);

const AUTHOR_EMAIL = 'arorakasak2005@gmail.com';

interface BookDetail {
  id: 'hello-ai' | 'make-the-data-talk';
  status: string;
  isPublished: boolean;
  title: string;
  subtitle: string;
  publisherLine: string;
  synopsis: string;
  chapters: string[];
  ctaLabel: string;
  ctaHref: string;
  external: boolean;
}

interface JourneyStage {
  id: string;
  title: string;
  subtitle: string;
  story: string;
}

interface AuthorsNote {
  kicker: string;
  title: string;
  readTime: string;
  paragraphs: string[];
}

const BOOKS: BookDetail[] = [
  {
    id: 'hello-ai',
    status: 'Published',
    isPublished: true,
    title: 'Hello AI:',
    subtitle: 'A Friendly Introduction to Machine Learning',
    publisherLine: 'Published by Eliva Press · 138 pages · ISBN 9999331718',
    synopsis:
      'Written for curious students, beginners, and builders who want to truly feel how machine learning works before the equations get heavy. Through everyday stories, clear mental models, and practical intuition, Hello AI bridges human thinking and artificial intelligence.',
    chapters: [
      'Why Machines Learn the Way We Do',
      'Data as Memory: Patterns, Noise & Bias',
      'From Linear Lines to Intelligent Decisions',
      'Neural Intuition Without the Intimidation',
      'Ethics, Curiosity & the Human Behind Every Model',
    ],
    ctaLabel: 'Find on Amazon',
    ctaHref: 'https://www.amazon.in/dp/9999331718',
    external: true,
  },
  {
    id: 'make-the-data-talk',
    status: 'In Progress',
    isPublished: false,
    title: 'MAKE THE DATA TALK:',
    subtitle: 'The Art of Turning Numbers into Meaning',
    publisherLine: 'Upcoming Second Book · Currently in Manuscript Draft',
    synopsis:
      'Numbers rarely persuade anyone on their own—stories do. Make the Data Talk explores how analysts, engineers, and thinkers turn messy spreadsheets, audit logs, and dashboards into narratives people understand in seconds and remember for years.',
    chapters: [
      'Listening Before Cleaning: What Messy Data Is Hiding',
      'The Anatomy of a Question Worth Answering',
      'Designing Visuals That Respect Attention',
      'From Spreadsheets to Strategy: Real-World Analytics Stories',
      'Finding Your Voice as a Data Storyteller',
    ],
    ctaLabel: 'Ask for Early Updates',
    ctaHref: `mailto:${AUTHOR_EMAIL}?subject=Updates%20on%20Make%20the%20Data%20Talk`,
    external: false,
  },
];

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'first-idea',
    title: 'The First Idea',
    subtitle: 'A spark that started it all.',
    story:
      'It began with late-night notes trying to explain machine learning to friends without losing them in jargon. I realized every algorithm has a human story underneath—it just needed a warmer voice.',
  },
  {
    id: 'seven-months',
    title: '7 Months of Writing',
    subtitle: 'Turning concepts into chapters.',
    story:
      'Seven months of handwritten outlines, rewritten drafts, coffee-stained notebooks, and testing explanations in real classrooms until every chapter felt like a friendly conversation.',
  },
  {
    id: 'tech-to-stories',
    title: 'From Tech to Stories',
    subtitle: 'Making complex simple.',
    story:
      'Publishing Hello AI taught me that clarity is its own form of craft. Whether building a dashboard or writing a chapter, the best work makes someone say, “Oh, now I actually get it.”',
  },
  {
    id: 'new-chapter',
    title: 'A New Chapter',
    subtitle: 'With Make the Data Talk.',
    story:
      'Now I’m pouring years of analytics, audit work, and teaching into my next manuscript—dedicated to the quiet art of turning raw rows and columns into unmistakable meaning.',
  },
];

const AUTHORS_NOTE: AuthorsNote = {
  kicker: 'Behind the Pages · Author’s Note',
  title: 'Why I Write Alongside Data Science',
  readTime: '3 min read',
  paragraphs: [
    'I started writing because curiosity has a way of overflowing. When I was learning machine learning, textbooks gave me formulas, and tutorials gave me code—but I kept wishing for a book that felt like a thoughtful friend sitting across the table.',
    'Over seven months, notebooks turned into chapters, and chapters became Hello AI, published with Eliva Press. Hearing from students who finally felt welcome inside AI was more rewarding than any benchmark score.',
    'Now, while working in data analytics and teaching, I’m writing Make the Data Talk—a love letter to clear thinking, honest charts, and the stories hiding quietly inside everyday numbers.',
  ],
};

const COLLAB_ROLES = [
  'Co-Author a Book',
  'Chapter Contributor',
  'Publisher / Editor',
  'Book Idea Discussion',
];

const FourPointStar: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
  </svg>
);

const EmeraldBookCover: React.FC<{
  variant: 'hello-ai' | 'make-data-talk';
  size?: 'hero' | 'showcase';
}> = ({ variant, size = 'showcase' }) => {
  const isHero = size === 'hero';
  return (
    <div
      className={`relative select-none ${
        isHero ? 'w-[126px] sm:w-[156px] aspect-[10/14]' : 'w-[162px] sm:w-[186px] aspect-[10/14]'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-2xl bg-[#38C483]/18 blur-xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-[4px] bottom-[4px] -right-[7px] w-[8px] rounded-r-[3px] bg-gradient-to-r from-[#C9D8CE] via-[#F2F5F1] to-[#9EB4A7]"
      />
      <div className="relative w-full h-full rounded-r-[6px] rounded-l-[2px] overflow-hidden border border-[#5AD69D]/35 bg-gradient-to-br from-[#0E2419] via-[#07150E] to-[#040B07] shadow-[0_24px_50px_-14px_rgba(0,0,0,0.85)] flex flex-col justify-between p-4 sm:p-5">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[10px] bg-gradient-to-r from-black/75 via-[#183828]/50 to-transparent"
        />
        <svg
          viewBox="0 0 200 120"
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 w-full h-[55%] opacity-80 pointer-events-none"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={`wave-${variant}-${size}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#58E3A3" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#1D7A51" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#07150E" stopOpacity="0" />
            </linearGradient>
          </defs>
          {variant === 'hello-ai' ? (
            <>
              <path
                d="M-10 85 C 40 35, 110 105, 210 42 L 210 120 L -10 120 Z"
                fill={`url(#wave-${variant}-${size})`}
              />
              <path
                d="M-10 92 C 52 48, 128 96, 210 56"
                fill="none"
                stroke="#7CF2BC"
                strokeWidth="1.4"
                strokeOpacity="0.7"
              />
              <path
                d="M-10 104 C 65 65, 138 106, 210 72"
                fill="none"
                stroke="#43C68A"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
            </>
          ) : (
            <>
              <path
                d="M-10 110 C 45 25, 115 95, 210 18 L 210 120 L -10 120 Z"
                fill={`url(#wave-${variant}-${size})`}
              />
              <path
                d="M-10 96 C 55 40, 120 88, 210 26"
                fill="none"
                stroke="#7CF2BC"
                strokeWidth="1.3"
                strokeOpacity="0.75"
              />
              <circle cx="52" cy="70" r="2.2" fill="#A6FAD4" />
              <circle cx="114" cy="64" r="2.6" fill="#7CF2BC" />
              <circle cx="158" cy="46" r="2" fill="#A6FAD4" />
              <circle cx="136" cy="82" r="1.8" fill="#5AD69D" />
              <line x1="52" y1="70" x2="114" y2="64" stroke="#7CF2BC" strokeOpacity="0.35" strokeWidth="0.8" />
              <line x1="114" y1="64" x2="158" y2="46" stroke="#7CF2BC" strokeOpacity="0.35" strokeWidth="0.8" />
              <line x1="114" y1="64" x2="136" y2="82" stroke="#7CF2BC" strokeOpacity="0.35" strokeWidth="0.8" />
            </>
          )}
        </svg>

        <div className="relative z-10 pl-1.5 pt-1">
          {variant === 'hello-ai' ? (
            <>
              <div
                className={`font-serifAuthor font-semibold text-[#F4EFE5] leading-[0.95] tracking-[-0.01em] ${
                  isHero ? 'text-[26px] sm:text-[31px]' : 'text-[32px] sm:text-[36px]'
                }`}
              >
                Hello
                <br />
                AI
              </div>
              <p
                className={`mt-2 text-[#B8D1C4] leading-[1.35] ${
                  isHero ? 'text-[8.5px] sm:text-[9.5px]' : 'text-[10px] sm:text-[10.5px]'
                }`}
              >
                A Friendly Introduction
                <br />
                to Machine Learning
              </p>
            </>
          ) : (
            <>
              <div
                className={`font-serifAuthor font-semibold text-[#F4EFE5] leading-[0.98] tracking-[0.01em] uppercase ${
                  isHero ? 'text-[17px] sm:text-[21px]' : 'text-[21px] sm:text-[24px]'
                }`}
              >
                MAKE
                <br />
                THE
                <br />
                DATA
                <br />
                TALK
              </div>
              <p
                className={`mt-2 text-[#B8D1C4] leading-[1.35] ${
                  isHero ? 'text-[8px] sm:text-[9px]' : 'text-[9.5px] sm:text-[10px]'
                }`}
              >
                The Art of Turning
                <br />
                Numbers into Meaning
              </p>
            </>
          )}
        </div>

        <div className="relative z-10 pl-1.5 text-[9.5px] tracking-[0.14em] uppercase text-[#DCECE3]/80">
          Kasak
        </div>
      </div>
    </div>
  );
};

const AuthorPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroLeftBookRef = useRef<HTMLDivElement>(null);
  const heroRightBookRef = useRef<HTMLDivElement>(null);
  const heroPortraitRef = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStageId, setActiveStageId] = useState<string>(JOURNEY_STAGES[0].id);
  const [selectedBook, setSelectedBook] = useState<BookDetail | null>(null);
  const [showAuthorsNote, setShowAuthorsNote] = useState(false);

  // Collaborate form state
  const [collabName, setCollabName] = useState('');
  const [collabEmail, setCollabEmail] = useState('');
  const [collabRole, setCollabRole] = useState<string>(COLLAB_ROLES[0]);
  const [bookTopic, setBookTopic] = useState('');
  const [collabMessage, setCollabMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPitch, setCopiedPitch] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Silky Lenis scrolling + restrained editorial ScrollTrigger choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Subtle vertical parallax on floating hero books only
      if (heroLeftBookRef.current) {
        gsap.to(heroLeftBookRef.current, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: '650px top',
            scrub: true,
          },
        });
      }
      if (heroRightBookRef.current) {
        gsap.to(heroRightBookRef.current, {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: pageRef.current,
            start: 'top top',
            end: '650px top',
            scrub: true,
          },
        });
      }

      // Calm fade-and-rise reveals triggering early as each section enters
      const blocks = pageRef.current?.querySelectorAll('[data-scroll-reveal]');
      blocks?.forEach((block) => {
        gsap.from(block, {
          y: 14,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, pageRef);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 260);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedBook(null);
        setShowAuthorsNote(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeStage =
    JOURNEY_STAGES.find((stage) => stage.id === activeStageId) || JOURNEY_STAGES[0];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const buildPitchPlainText = () =>
    [
      `Hi Kasak,`,
      ``,
      `I would love to collaborate with you on a book.`,
      ``,
      `Name: ${collabName.trim()}`,
      `Email: ${collabEmail.trim()}`,
      `Collaboration Type: ${collabRole}`,
      `Book Topic / Working Title: ${bookTopic.trim()}`,
      ``,
      `Idea & Message:`,
      collabMessage.trim(),
    ].join('\n');

  const handleCollabSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!collabName.trim() || !collabEmail.trim() || !bookTopic.trim() || !collabMessage.trim()) {
      setFormError('Please fill in your name, email, book topic, and a short message.');
      return;
    }

    setFormError(null);
    const subject = `Book Collaboration (${collabRole}): ${bookTopic.trim()}`;
    const body = buildPitchPlainText();
    const mailtoUrl = `mailto:${AUTHOR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPreparedMailto(mailtoUrl);

    // Trigger user's email client cleanly without window.open
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyText = (text: string, which: 'email' | 'pitch') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        if (which === 'email') {
          setCopiedEmail(true);
          window.setTimeout(() => setCopiedEmail(false), 2200);
        } else {
          setCopiedPitch(true);
          window.setTimeout(() => setCopiedPitch(false), 2200);
        }
      });
    }
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#050C08] text-[#F3EFE6] selection:bg-[#38B880] selection:text-[#04110A] overflow-x-clip"
    >
      <ScrollProgressBar tone="author" />

      {/* Top Bar — 3-Zone Editorial Contract */}
      <header className="sticky top-0 z-40 bg-[#050C08]/90 border-b border-[#1A3327]/70 backdrop-blur-md">
        <div className="max-w-[1260px] mx-auto px-6 sm:px-10 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Editorial Serif Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <span className="font-serifAuthor font-semibold text-[28px] leading-none text-[#58D69B] group-hover:text-[#7FF0BA] transition-colors">
              K
            </span>
            <span className="font-serifAuthor font-semibold text-[18px] tracking-[0.18em] uppercase text-[#EEF3EE]">
              Kasak
            </span>
          </Link>

          {/* Zone 2: Clean single-line navigation */}
          <nav
            aria-label="Author navigation"
            className="hidden md:flex items-center gap-8 text-[13.5px] font-medium tracking-[0.06em] uppercase text-[#B8C7BE]"
          >
            <Link to="/#work" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Work
            </Link>
            <span className="relative font-serifAuthor italic normal-case tracking-[0.02em] text-[18px] text-[#F3EFE6] font-medium whitespace-nowrap shrink-0 py-1">
              Author
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-[2px] bg-gradient-to-r from-transparent via-[#58D69B] to-transparent"
              />
            </span>
            <a
              href="#my-books"
              onClick={(e) => scrollToSection(e, 'my-books')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Books
            </a>
            <a
              href="#collaborate"
              onClick={(e) => scrollToSection(e, 'collaborate')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Collaborate
            </a>
            <Link to="/#contact" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
              Contact
            </Link>
          </nav>

          {/* Zone 3: Primary action */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#collaborate"
              onClick={(e) => scrollToSection(e, 'collaborate')}
              className="inline-flex items-center gap-2 rounded-full border border-[#3E765B] bg-[#0B1D14]/80 px-5 py-2 text-[13.5px] font-medium text-[#EEF5F0] hover:border-[#62DFA5] hover:bg-[#10291D] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Write Together</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#58D69B]" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F3EFE6] hover:bg-[#11261B] transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[#07120C] border-t border-[#1A3327] px-6 py-4 space-y-1">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block py-2.5 text-[15px] text-[#DCE6DF] border-b border-[#14291F]"
            >
              Home Portfolio
            </Link>
            <a
              href="#my-books"
              onClick={(e) => scrollToSection(e, 'my-books')}
              className="block py-2.5 text-[15px] text-[#DCE6DF] border-b border-[#14291F]"
            >
              Books
            </a>
            <a
              href="#behind-pages"
              onClick={(e) => scrollToSection(e, 'behind-pages')}
              className="block py-2.5 text-[15px] text-[#DCE6DF] border-b border-[#14291F]"
            >
              Writing Journey
            </a>
            <a
              href="#collaborate"
              onClick={(e) => scrollToSection(e, 'collaborate')}
              className="block py-2.5 text-[15px] text-[#6AE2AA] font-medium border-b border-[#14291F]"
            >
              Collaborate on a Book
            </a>
            <a
              href={`mailto:${AUTHOR_EMAIL}`}
              className="inline-flex items-center gap-2 mt-3 rounded-full border border-[#3E765B] px-5 py-2.5 text-[14px] font-medium text-[#EEF5F0]"
            >
              <span>Email Kasak</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#58D69B]" />
            </a>
          </div>
        )}
      </header>

      {/* 1. HERO — THE AUTHOR'S SPACE */}
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(65% 60% at 72% 42%, rgba(45, 166, 110, 0.24) 0%, rgba(11, 35, 24, 0.45) 48%, rgba(5, 12, 8, 1) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-full lg:w-[58%] opacity-[0.08]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #6CE3AC 0px, #6CE3AC 1px, transparent 1px, transparent 34px), repeating-linear-gradient(0deg, #6CE3AC 0px, #6CE3AC 1px, transparent 1px, transparent 88px)',
          }}
        />

        <div className="relative max-w-[1260px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3 text-[12px] font-medium tracking-[0.22em] uppercase text-[#8ADDB6]">
                <FourPointStar className="w-3.5 h-3.5 text-[#64E3A7] shrink-0" />
                <span>The Author’s Space</span>
                <span aria-hidden="true" className="h-[1px] w-16 bg-[#2F5B46]" />
              </div>

              <h1 className="font-serifAuthor font-medium text-[44px] sm:text-[56px] lg:text-[64px] leading-[1.02] tracking-[-0.01em] text-[#F5F1E7] [text-wrap:balance]">
                BEYOND THE DATA,
                <br />
                THERE ARE
                <br />
                <span className="italic font-semibold text-[#5BD69C] text-[1.12em]">
                  STORIES.
                </span>
              </h1>

              <p className="text-[16px] leading-[1.7] text-[#B8C6BE] max-w-[430px] text-justify [hyphens:auto]">
                I’m Kasak — an AI &amp; Data Science professional who also finds joy in turning
                complex ideas into stories worth reading.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href="#my-books"
                  onClick={(e) => scrollToSection(e, 'my-books')}
                  className="inline-flex items-center gap-3 rounded-full border border-[#438263] bg-[#0B2016]/85 px-7 py-3.5 text-[12.5px] font-semibold tracking-[0.16em] uppercase text-[#F3EFE6] hover:border-[#6CE3AC] hover:bg-[#113122] transition-colors min-h-[48px] whitespace-nowrap"
                >
                  <span>Explore My Books</span>
                  <ArrowRight className="w-4 h-4 text-[#64E3A7]" />
                </a>
                <a
                  href="#collaborate"
                  onClick={(e) => scrollToSection(e, 'collaborate')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#244535] px-6 py-3.5 text-[13px] font-medium text-[#C5D4CB] hover:text-white hover:border-[#498567] transition-colors min-h-[48px] whitespace-nowrap"
                >
                  <span>Co-Author With Me</span>
                </a>
              </div>
            </div>

            {/* Right Literary Composition: Floating Books + Luminous Orbits + Portrait */}
            <div className="lg:col-span-7 relative min-h-[430px] sm:min-h-[490px] flex items-center justify-center">
              <svg
                viewBox="0 0 640 460"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <defs>
                  <linearGradient id="orbitGlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#6AF0B2" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#8BFFCA" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#6AF0B2" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="320"
                  cy="240"
                  rx="265"
                  ry="108"
                  transform="rotate(-11 320 240)"
                  fill="none"
                  stroke="url(#orbitGlow)"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="320"
                  cy="252"
                  rx="230"
                  ry="84"
                  transform="rotate(9 320 252)"
                  fill="none"
                  stroke="url(#orbitGlow)"
                  strokeWidth="0.9"
                  strokeOpacity="0.55"
                />
                <circle cx="105" cy="186" r="2.6" fill="#9BFFD2" />
                <circle cx="536" cy="212" r="2.2" fill="#9BFFD2" />
                <circle cx="235" cy="340" r="2" fill="#64E3A7" />
              </svg>

              {/* Floating left book: Hello AI */}
              <div
                ref={heroLeftBookRef}
                className="hidden sm:block absolute left-2 md:left-6 top-6 z-20 -rotate-[11deg] transition-transform duration-500 hover:-rotate-[6deg] hover:-translate-y-1.5"
              >
                <button
                  type="button"
                  onClick={() => setSelectedBook(BOOKS[0])}
                  aria-label="Inspect Hello AI book"
                  className="focus-visible:outline-none text-left"
                >
                  <EmeraldBookCover variant="hello-ai" size="hero" />
                </button>
              </div>

              {/* Floating right book: MAKE THE DATA TALK */}
              <div
                ref={heroRightBookRef}
                className="hidden sm:block absolute right-2 md:right-6 top-10 z-20 rotate-[11deg] transition-transform duration-500 hover:rotate-[6deg] hover:-translate-y-1.5"
              >
                <button
                  type="button"
                  onClick={() => setSelectedBook(BOOKS[1])}
                  aria-label="Inspect Make the Data Talk book"
                  className="focus-visible:outline-none text-left"
                >
                  <EmeraldBookCover variant="make-data-talk" size="hero" />
                </button>
              </div>

              {/* Central Studio Portrait */}
              <div ref={heroPortraitRef} className="relative z-10 flex flex-col items-center">
                <div className="relative w-[250px] sm:w-[300px] h-[340px] sm:h-[400px] rounded-t-[170px] rounded-b-[28px] overflow-hidden border border-[#2F5B46]/60 bg-gradient-to-b from-[#132B20] via-[#0B1B13] to-[#060F0A] flex items-end justify-center shadow-[0_32px_70px_-20px_rgba(0,0,0,0.9)]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 top-8 h-48 rounded-full bg-[#44C78A]/20 blur-2xl"
                  />
                  <img
                    src="/kasak-removebg-preview.png"
                    alt="Kasak — Author portrait"
                    className="relative z-10 w-[92%] h-[92%] object-contain object-bottom select-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050C08] via-[#050C08]/75 to-transparent z-20"
                  />
                  <div className="absolute bottom-3.5 inset-x-0 z-30 flex items-center justify-center gap-2.5 text-[#7CF0BA]">
                    <BookOpen className="w-4 h-4" />
                    <span className="font-serifAuthor italic text-[17px] tracking-[0.04em] text-[#E9F5EE]">
                      K · Author Editions
                    </span>
                  </div>
                </div>
              </div>

              <p className="hidden sm:block absolute right-4 bottom-2 z-30 font-handwriting text-[26px] leading-[1.08] text-[#DFD8A9] -rotate-[8deg] select-none">
                Turn curiosity
                <br />
                into words ♡
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Emerald Divider */}
      <div className="max-w-[1260px] mx-auto px-6 sm:px-10">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#254A38] to-transparent" />
      </div>

      {/* 2. MY BOOKS — Books I've brought to life. */}
      <section id="my-books" className="relative py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 45% at 55% 50%, rgba(36, 134, 89, 0.12) 0%, rgba(5, 12, 8, 0) 100%)',
          }}
        />
        <div data-scroll-reveal className="relative max-w-[1260px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center gap-3 text-[11.5px] font-medium tracking-[0.22em] uppercase text-[#8ADDB6]">
                <span>My Books</span>
                <span aria-hidden="true" className="h-[1px] flex-1 max-w-[80px] bg-[#294E3D]" />
              </div>

              <h2 className="font-serifAuthor font-medium text-[40px] sm:text-[46px] leading-[1.06] text-[#F5F1E7]">
                Books I’ve
                <br />
                brought <span className="italic text-[#5BD69C]">to life.</span>
              </h2>

              <p className="text-[14.5px] leading-[1.65] text-[#A8B8AF]">
                Ideas turned into pages, one chapter at a time.
              </p>

              <FourPointStar className="w-4 h-4 text-[#479973] pt-2" />
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-10">
              {BOOKS.map((book) => (
                <article
                  key={book.id}
                  className="group rounded-[22px] border border-[#1E3B2D] bg-[#08140E]/85 p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-7 hover:border-[#3A7559] transition-colors"
                >
                  <div className="relative flex flex-col items-center shrink-0">
                    <div className="transition-transform duration-300 group-hover:-translate-y-1.5">
                      <EmeraldBookCover
                        variant={book.id === 'hello-ai' ? 'hello-ai' : 'make-data-talk'}
                        size="showcase"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-3 w-[160px] h-[14px] rounded-full border border-[#58D69B]/40 bg-gradient-to-r from-transparent via-[#3CC485]/35 to-transparent shadow-[0_0_24px_rgba(72,214,149,0.45)]"
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <div className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#7EE2B3]">
                      {book.isPublished ? 'Published · Eliva Press' : 'In Progress · Upcoming'}
                    </div>

                    <h3 className="mt-3 font-serifAuthor font-semibold text-[25px] leading-[1.15] text-[#F5F1E7]">
                      {book.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#C6D4CC]">
                      {book.subtitle}
                    </p>

                    <div className="my-4 h-[1px] w-10 bg-[#2E5945] mx-auto sm:mx-0" />

                    <button
                      type="button"
                      onClick={() => setSelectedBook(book)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#3B7157] bg-[#0B1D14] px-5 py-2.5 text-[13px] font-medium text-[#EEF4F0] hover:border-[#6AE3AA] hover:bg-[#122D20] transition-colors min-h-[42px]"
                    >
                      <span>Know More</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#5BD69C]" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Emerald Divider */}
      <div className="max-w-[1260px] mx-auto px-6 sm:px-10">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#254A38] to-transparent" />
      </div>

      {/* 3. BEHIND THE PAGES — My Writing Journey. */}
      <section id="behind-pages" className="relative py-20 sm:py-28">
        <div data-scroll-reveal className="max-w-[1260px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-3 space-y-5">
              <div className="flex items-center gap-3 text-[11.5px] font-medium tracking-[0.22em] uppercase text-[#8ADDB6]">
                <span>Behind the Pages</span>
                <span aria-hidden="true" className="h-[1px] flex-1 max-w-[60px] bg-[#294E3D]" />
              </div>

              <h2 className="font-serifAuthor font-medium text-[40px] sm:text-[46px] leading-[1.06] text-[#F5F1E7]">
                My Writing
                <br />
                <span className="italic text-[#5BD69C]">Journey.</span>
              </h2>

              <p className="text-[14.5px] leading-[1.7] text-[#A8B8AF] text-justify [hyphens:auto]">
                A journey of ideas, drafts, and a deep love for both technology and storytelling.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowAuthorsNote(true)}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#3B7157] bg-[#0B1D14] px-6 py-2.5 text-[13.5px] font-medium text-[#EEF4F0] hover:border-[#6AE3AA] hover:bg-[#122D20] transition-colors min-h-[44px]"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5BD69C]" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-8">
              <div className="relative rounded-[22px] border border-[#1E3B2D] bg-gradient-to-br from-[#0F2118] via-[#09150F] to-[#060E0A] overflow-hidden p-6 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-7">
                    <div className="rounded-[14px] border border-[#2C4B3B]/60 bg-[#121D18] p-4 sm:p-5 shadow-inner">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-[8px] bg-[#EFE9DC] text-[#282E2B] p-4 space-y-2 shadow-sm">
                          <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6B63]">
                            Draft · Ch. 01
                          </div>
                          <p className="font-handwriting text-[17px] leading-[1.25] text-[#1A2A22]">
                            Every algorithm begins as a human question. Explain the feeling before
                            the formula…
                          </p>
                          <div className="space-y-1.5 pt-1 opacity-30">
                            <div className="h-[1px] bg-[#1A2A22] w-full" />
                            <div className="h-[1px] bg-[#1A2A22] w-5/6" />
                            <div className="h-[1px] bg-[#1A2A22] w-3/4" />
                          </div>
                        </div>
                        <div className="rounded-[8px] bg-[#E8E1D2] text-[#282E2B] p-4 space-y-2 shadow-sm">
                          <div className="text-[10px] uppercase tracking-[0.18em] text-[#5D6B63]">
                            Margin Notes
                          </div>
                          <p className="font-handwriting text-[16px] leading-[1.28] text-[#1A2A22]">
                            1. Real stories first
                            <br />
                            2. Keep math gentle
                            <br />
                            3. Make data speak
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-5 flex items-end justify-between sm:justify-around gap-4">
                    <div className="space-y-1.5 w-[130px]">
                      <div className="h-5 rounded-sm bg-[#1F3A2C] border border-[#3E7459]/40 px-2 flex items-center text-[9px] tracking-[0.12em] uppercase text-[#C9DDD1]">
                        Hello AI · Draft
                      </div>
                      <div className="h-6 rounded-sm bg-[#14281E] border border-[#315D47]/40 px-2 flex items-center text-[9px] tracking-[0.12em] uppercase text-[#98B5A5]">
                        Data Stories
                      </div>
                      <div className="h-5 rounded-sm bg-[#2A1C22] border border-[#6E3548]/40 px-2 flex items-center text-[9px] tracking-[0.12em] uppercase text-[#E7C6D0]">
                        Notes &amp; Essays
                      </div>
                    </div>

                    <div className="relative flex items-center">
                      <div className="w-16 h-[72px] rounded-b-[14px] rounded-t-[4px] border border-[#3C7659]/70 bg-gradient-to-b from-[#132E21] to-[#081710] flex items-center justify-center shadow-[0_14px_30px_rgba(0,0,0,0.7)]">
                        <span className="font-serifAuthor font-bold text-[30px] text-[#58D69B]">
                          K
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="w-4 h-9 -ml-1 rounded-r-full border-2 border-l-0 border-[#3C7659]/70"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div
                    aria-hidden="true"
                    className="hidden lg:block absolute top-[11px] left-3 right-3 h-[1px] bg-gradient-to-r from-[#58D69B]/70 via-[#2E644B] to-[#58D69B]/40"
                  />

                  {JOURNEY_STAGES.map((stage) => {
                    const isActive = stage.id === activeStage.id;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setActiveStageId(stage.id)}
                        className={`relative text-left pt-6 pr-2 rounded-xl transition-colors focus-visible:outline-none ${
                          isActive ? 'text-[#F5F1E7]' : 'text-[#A7B7AE] hover:text-[#E5EEE8]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-[4px] left-0 flex items-center justify-center w-[15px] h-[15px] ${
                            isActive ? 'text-[#7CF2BC]' : 'text-[#3D7A5C]'
                          }`}
                        >
                          <FourPointStar className="w-3.5 h-3.5" />
                        </span>
                        <div className="font-semibold text-[15px] leading-snug">{stage.title}</div>
                        <div className="mt-1 text-[13px] leading-relaxed text-[#92A69B]">
                          {stage.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-[16px] border border-[#1E3B2D] bg-[#08150F]/90 px-6 py-4 text-[14.5px] leading-[1.7] text-[#C8D6CE] text-justify [hyphens:auto]">
                  <span className="font-serifAuthor italic text-[17px] text-[#6AE2AA] mr-2">
                    {activeStage.title}:
                  </span>
                  {activeStage.story}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Emerald Divider */}
      <div className="max-w-[1260px] mx-auto px-6 sm:px-10">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#254A38] to-transparent" />
      </div>

      {/* 4. COLLABORATE — Write a Book Together (Transfers straight to Kasak's email) */}
      <section id="collaborate" className="relative py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(52% 48% at 74% 50%, rgba(44, 152, 102, 0.14) 0%, rgba(5, 12, 8, 0) 100%)',
          }}
        />
        <div data-scroll-reveal className="relative max-w-[1260px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Intro & Direct Email Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-[11.5px] font-medium tracking-[0.22em] uppercase text-[#8ADDB6]">
                <FourPointStar className="w-3.5 h-3.5 text-[#64E3A7] shrink-0" />
                <span>Collaborate</span>
                <span aria-hidden="true" className="h-[1px] flex-1 max-w-[70px] bg-[#294E3D]" />
              </div>

              <h2 className="font-serifAuthor font-medium text-[42px] sm:text-[50px] leading-[1.04] text-[#F5F1E7] [text-wrap:balance]">
                Want to write a book{' '}
                <span className="italic text-[#5BD69C]">together?</span>
              </h2>

              <p className="text-[15px] leading-[1.72] text-[#B3C3BA] text-justify [hyphens:auto]">
                If you have a book idea in AI, machine learning, data storytelling, or accessible
                technology—and want a co-author, contributor, or thoughtful editorial partner—send
                your pitch straight to my inbox.
              </p>

              {/* Clean unboxed list of collaboration ways */}
              <div className="pt-2 space-y-3 text-[14px] text-[#C8D6CE]">
                <div className="flex items-start gap-3">
                  <span className="font-serifAuthor italic text-[#6AE2AA] tabular-nums">01.</span>
                  <span>Co-authoring beginner-friendly AI, data science &amp; analytics books</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-serifAuthor italic text-[#6AE2AA] tabular-nums">02.</span>
                  <span>Guest chapters, case studies &amp; technical manuscript reviews</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-serifAuthor italic text-[#6AE2AA] tabular-nums">03.</span>
                  <span>Publishing enquiries, forewords &amp; university reading editions</span>
                </div>
              </div>

              {/* Direct Email Bar */}
              <div className="pt-4 border-t border-[#1C382B] flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${AUTHOR_EMAIL}?subject=${encodeURIComponent('Book Collaboration Idea')}`}
                  className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#7FF0BA] hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{AUTHOR_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(AUTHOR_EMAIL, 'email')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#2C5541] px-3.5 py-1.5 text-[12px] font-medium text-[#C8D6CE] hover:border-[#64E3A7] hover:text-white transition-colors min-h-[34px]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#64E3A7]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Interactive Book Collaboration Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleCollabSubmit}
                noValidate
                className="rounded-[24px] border border-[#214232] bg-[#08150F]/95 p-6 sm:p-8 lg:p-9 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="collab-name"
                      className="block text-[12.5px] font-medium text-[#B8C7BE] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="collab-name"
                      type="text"
                      required
                      value={collabName}
                      onChange={(e) => setCollabName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full rounded-[12px] border border-[#254938] bg-[#050E09] px-4 py-3 text-[14.5px] text-[#F3EFE6] placeholder:text-[#5B7266] focus:border-[#5BD69C] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="collab-email"
                      className="block text-[12.5px] font-medium text-[#B8C7BE] mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="collab-email"
                      type="email"
                      required
                      value={collabEmail}
                      onChange={(e) => setCollabEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-[12px] border border-[#254938] bg-[#050E09] px-4 py-3 text-[14.5px] text-[#F3EFE6] placeholder:text-[#5B7266] focus:border-[#5BD69C] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Collaboration Type Selector */}
                <div>
                  <span className="block text-[12.5px] font-medium text-[#B8C7BE] mb-2">
                    How would you like to collaborate?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {COLLAB_ROLES.map((role) => {
                      const active = collabRole === role;
                      return (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setCollabRole(role)}
                          className={`rounded-[10px] px-3.5 py-2 text-[13px] font-medium border transition-colors min-h-[38px] whitespace-nowrap ${
                            active
                              ? 'border-[#5BD69C] bg-[#133324] text-[#F5F1E7]'
                              : 'border-[#214031] bg-[#060F0A] text-[#9BB0A4] hover:border-[#396D54] hover:text-white'
                          }`}
                        >
                          {role}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="collab-topic"
                    className="block text-[12.5px] font-medium text-[#B8C7BE] mb-2"
                  >
                    Book Topic or Working Title
                  </label>
                  <input
                    id="collab-topic"
                    type="text"
                    required
                    value={bookTopic}
                    onChange={(e) => setBookTopic(e.target.value)}
                    placeholder="e.g. Everyday AI for Product Designers"
                    className="w-full rounded-[12px] border border-[#254938] bg-[#050E09] px-4 py-3 text-[14.5px] text-[#F3EFE6] placeholder:text-[#5B7266] focus:border-[#5BD69C] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="collab-message"
                    className="block text-[12.5px] font-medium text-[#B8C7BE] mb-2"
                  >
                    Tell me about the book idea
                  </label>
                  <textarea
                    id="collab-message"
                    rows={4}
                    required
                    value={collabMessage}
                    onChange={(e) => setCollabMessage(e.target.value)}
                    placeholder="Share who the book is for, rough outline or vision, and your timeline..."
                    className="w-full rounded-[12px] border border-[#254938] bg-[#050E09] px-4 py-3 text-[14.5px] leading-[1.6] text-[#F3EFE6] placeholder:text-[#5B7266] focus:border-[#5BD69C] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-[13.5px] text-[#F5A8B8]">
                    {formError}
                  </p>
                )}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#58D69B] text-[#05140D] px-7 py-3.5 text-[14px] font-bold hover:bg-[#77EBB4] transition-colors min-h-[48px] whitespace-nowrap"
                  >
                    <span>Send to Kasak’s Email</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <span className="text-[12.5px] text-[#8AA094]">
                    Opens your email app addressed to {AUTHOR_EMAIL}
                  </span>
                </div>

                {/* Inline confirmation + iframe-safe fallback */}
                {preparedMailto && (
                  <div className="rounded-[14px] border border-[#346E53] bg-[#0C2418] p-4 space-y-2.5">
                    <p className="text-[13.5px] text-[#D8EDE2]">
                      Your book collaboration draft is ready for{' '}
                      <strong className="text-white">{AUTHOR_EMAIL}</strong>. If your mail client
                      didn’t open automatically, open it directly below or copy the formatted pitch.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={preparedMailto}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#58D69B] text-[#05140D] px-4 py-2 text-[13px] font-bold hover:bg-[#77EBB4] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(buildPitchPlainText(), 'pitch')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#3C7659] px-4 py-2 text-[13px] font-medium text-[#E5F2EB] hover:border-[#6AE2AA] transition-colors"
                      >
                        {copiedPitch ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#6AE2AA]" />
                            <span>Pitch Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Pitch Text</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING LITERARY BANNER */}
      <footer className="relative pt-16 pb-16 sm:pt-24 sm:pb-20 overflow-hidden border-t border-[#183125]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px]"
          style={{
            background:
              'radial-gradient(50% 75% at 50% 100%, rgba(74, 214, 148, 0.28) 0%, rgba(12, 42, 28, 0.35) 55%, rgba(5, 12, 8, 0) 100%)',
          }}
        />

        <div data-scroll-reveal className="relative max-w-[820px] mx-auto px-6 sm:px-10 text-center">
          <h2 className="font-serifAuthor italic font-medium text-[36px] sm:text-[50px] lg:text-[56px] leading-[1.12] text-[#F5F1E7] [text-wrap:balance]">
            Some ideas are too important
            <br />
            to remain just thoughts.
          </h2>

          <svg
            viewBox="0 0 220 18"
            aria-hidden="true"
            className="mx-auto mt-3 w-[170px] h-[14px] text-[#58D69B]"
          >
            <path
              d="M8 12 C 66 4, 148 3, 212 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#collaborate"
              onClick={(e) => scrollToSection(e, 'collaborate')}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#488B6A] bg-[#0B2116]/90 px-7 py-3 text-[14px] font-medium text-[#F5F1E7] hover:border-[#76ECBA] hover:bg-[#133323] transition-colors min-h-[46px]"
            >
              <span>Collaborate on a Book</span>
              <ArrowRight className="w-4 h-4 text-[#6AE2AA]" />
            </a>

            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#234334] px-6 py-3 text-[14px] font-medium text-[#B8C7BE] hover:text-white hover:border-[#41785E] transition-colors min-h-[46px]"
            >
              ← Back to Main Portfolio
            </Link>
          </div>

          <svg
            viewBox="0 0 420 68"
            aria-hidden="true"
            className="mx-auto mt-12 w-full max-w-[380px] h-auto opacity-80"
          >
            <path
              d="M30 56 Q 120 26 210 54 Q 300 26 390 56"
              fill="none"
              stroke="#7AF0BA"
              strokeWidth="1.6"
              strokeOpacity="0.7"
            />
            <path
              d="M52 50 Q 130 16 210 46 Q 290 16 368 50"
              fill="none"
              stroke="#58D69B"
              strokeWidth="1.1"
              strokeOpacity="0.5"
            />
            <path
              d="M78 44 Q 144 8 210 38 Q 276 8 342 44"
              fill="none"
              stroke="#A3FAD2"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            <circle cx="210" cy="48" r="4" fill="#A6FCD5" />
          </svg>
        </div>
      </footer>

      {/* BOOK DETAILS MODAL */}
      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedBook.title}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="relative max-w-[680px] w-full rounded-[24px] border border-[#2B5340] bg-[#08150F] text-[#F3EFE6] p-7 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBook(null)}
              aria-label="Close book details"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#264A39] text-[#C6D4CC] hover:text-white hover:bg-[#112A1E] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#6EE6AE]">
              {selectedBook.status}
            </div>
            <h3 className="mt-2 font-serifAuthor font-semibold text-[34px] sm:text-[40px] leading-[1.08] text-white">
              {selectedBook.title} {selectedBook.subtitle}
            </h3>
            <p className="mt-2 text-[13.5px] text-[#8FA89B]">{selectedBook.publisherLine}</p>

            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#D1DDD6]">
              {selectedBook.synopsis}
            </p>

            <div className="mt-6 pt-5 border-t border-[#1B372A]">
              <div className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#8ADDB6] mb-3">
                Inside the Chapters
              </div>
              <ol className="space-y-2.5 text-[14.5px] text-[#DCE6DF]">
                {selectedBook.chapters.map((chapter, idx) => (
                  <li key={chapter} className="flex items-start gap-3">
                    <span className="font-serifAuthor italic text-[#64E3A7] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{chapter}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={selectedBook.ctaHref}
                target={selectedBook.external ? '_blank' : undefined}
                rel={selectedBook.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 rounded-full bg-[#58D69B] text-[#05140D] px-6 py-3 text-[14px] font-bold hover:bg-[#77EBB4] transition-colors min-h-[44px]"
              >
                <span>{selectedBook.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                className="inline-flex items-center justify-center rounded-full border border-[#2C5441] px-6 py-3 text-[14px] font-medium text-[#C8D6CE] hover:text-white transition-colors min-h-[44px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AUTHOR'S NOTE MODAL */}
      {showAuthorsNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={AUTHORS_NOTE.title}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setShowAuthorsNote(false)}
        >
          <div
            className="relative max-w-[640px] w-full rounded-[24px] border border-[#2B5340] bg-[#08150F] text-[#F3EFE6] p-7 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowAuthorsNote(false)}
              aria-label="Close author note"
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#264A39] text-[#C6D4CC] hover:text-white hover:bg-[#112A1E] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[12px] tracking-[0.16em] uppercase text-[#6EE6AE]">
              <span>{AUTHORS_NOTE.kicker}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#8FA89B]">{AUTHORS_NOTE.readTime}</span>
            </div>

            <h3 className="mt-3 font-serifAuthor font-semibold text-[34px] sm:text-[40px] leading-[1.1] text-white">
              {AUTHORS_NOTE.title}
            </h3>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.75] text-[#D1DDD6]">
              {AUTHORS_NOTE.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-[#1B372A] flex items-center justify-between">
              <span className="font-handwriting text-[22px] text-[#DFD8A9]">— Kasak</span>
              <button
                type="button"
                onClick={() => setShowAuthorsNote(false)}
                className="inline-flex items-center justify-center rounded-full border border-[#2C5441] px-5 py-2.5 text-[13.5px] font-medium text-[#DCE6DF] hover:text-white hover:border-[#58D69B] transition-colors min-h-[42px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthorPage;
