import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Sparkles, X } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'kasak';
  text: string;
}

const PRESET_QUESTIONS = [
  "What is Kasak's role at CAG of India?",
  'Tell me about her book "Hello AI"',
  'What are her GATE 2026 & UGC NET credentials?',
  'Summarize her Python, SQL & KNIME projects',
];

const KNOWLEDGE_BASE: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['cag', 'audit', 'role', 'young professional', 'experience', 'intern', 'nrega', 'gem'],
    answer:
      'Kasak works at the Office of the Comptroller & Auditor General of India (CAG) as a Young Professional (Sep 2026 – Present) and previously as a Data Analytics Intern (Jan – Jul 2026). She builds automated KNIME, Python, and SQL remote-audit workflows over 11,000+ NREGA and GeM procurement records with AWS S3 integration.',
  },
  {
    keywords: ['book', 'hello ai', 'author', 'eliva', 'isbn', 'publication', 'paper', 'research'],
    answer:
      'Kasak authored "Hello AI: A Friendly Introduction to Machine Learning" (Eliva Press, ISBN: 9999331718) and published 3 peer-reviewed research papers in IJEDR (Nutricaree), IJPREMS (Next Generation Cities), and NCBISF\'24 (Image to Pencil Recognition using ML & OpenCV).',
  },
  {
    keywords: ['gate', 'net', 'ugc', 'education', 'degree', 'btech', 'percentage', 'score', '94.5'],
    answer:
      'Kasak graduated with a 94.5% aggregate in B.Tech (Artificial Intelligence & Data Science) from GGSIPU (2022–2026). She has qualified both GATE 2026 (Data Science & AI) and UGC NET (Computer Science & Applications).',
  },
  {
    keywords: ['project', 'mapmywork', 'campushire', 'skill', 'python', 'sql', 'knime', 'gis', 'emotion'],
    answer:
      'Her key systems include: (1) CAG Remote Audit & Anomaly Engine (KNIME, Python, REST APIs, AWS S3), (2) MapMyWork Geospatial Workforce Intelligence (Python, GeoPandas), (3) CampusHire Analytics SQL Verification Platform, and (4) EmotionsMemoria AI Memory Capsule App.',
  },
];

export const AskKasakDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'kasak',
      text: "Welcome to Kasak's interactive dossier. Ask me anything about her work at CAG of India, GATE 2026 & UGC NET credentials, projects, or her book 'Hello AI'.",
    },
  ]);

  const handleAsk = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const lower = trimmed.toLowerCase();
    const matched = KNOWLEDGE_BASE.find((item) =>
      item.keywords.some((kw) => lower.includes(kw))
    );

    const replyText = matched
      ? matched.answer
      : 'Kasak is a B.Tech AI & Data Science graduate (94.5%), GATE 2026 & UGC NET qualified, published author of "Hello AI" (ISBN 9999331718), and Young Professional in Data Analytics & Remote Audit at CAG of India. Reach her directly at arorakasak2005@gmail.com.';

    const botMsg: Message = {
      id: `k-${Date.now() + 1}`,
      sender: 'kasak',
      text: replyText,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open Ask Kasak Portfolio Assistant"
        className="fixed bottom-6 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#8B5CF6]/45 bg-[#0D0F1A]/85 backdrop-blur-xl px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white shadow-[0_0_32px_-6px_rgba(139,92,246,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7DD3FC]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#8B5CF6] text-white">
          <MessageSquare className="h-3 w-3" />
        </span>
        <span>Ask Kasak</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-end justify-end bg-black/60 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[480px] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-[#8B5CF6]/40 bg-[#0B0D18]/95 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-[#C4B5FD]" />
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-white">
                    Dossier Assistant
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  className="rounded-full p-1.5 text-[#A1A7BD] hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-[#8B5CF6] text-white font-medium'
                          : 'border border-white/10 bg-white/[0.04] text-[#D7DBE8]'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}

                <div className="pt-2">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6C728B]">
                    Suggested Queries
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleAsk(q)}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-left font-mono text-[10px] text-[#A1A7BD] transition-colors hover:border-[#8B5CF6]/70 hover:text-white"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAsk(input);
                }}
                className="flex items-center gap-2 border-t border-white/10 bg-[#080910]/80 p-3"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about CAG audit, GATE 2026, Hello AI..."
                  className="flex-1 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs text-white placeholder-[#6C728B] focus:border-[#8B5CF6] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send query"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AskKasakDrawer;
