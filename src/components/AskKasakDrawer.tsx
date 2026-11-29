import React, { useState } from 'react';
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
      'Kasak works at the Office of the Comptroller & Auditor General of India (CAG) as a Young Professional (Sep 2026 – Present) and previously as a Data Analytics Intern (Jan – Jul 2026). She builds automated KNIME, Python, and SQL remote-audit workflows over 11,200+ NREGA and GeM procurement records with AWS S3 integration.',
  },
  {
    keywords: ['book', 'hello ai', 'author', 'eliva', 'isbn', 'publication', 'paper', 'research'],
    answer:
      'Kasak authored the book "Hello AI: A Friendly Introduction to Machine Learning" (Eliva Press, ISBN: 9999331718) and published 3 peer-reviewed research papers in IJEDR (Nutricaree), IJPREMS (Web Cloning), and NCBISF\'24 (Emotions Memoria).',
  },
  {
    keywords: ['gate', 'net', 'ugc', 'education', 'degree', 'btech', 'percentage', 'score', '94.5'],
    answer:
      'Kasak graduated with a 94.5% aggregate in B.Tech (Artificial Intelligence & Data Science) from GGSIPU (2022–2026). She has qualified both GATE 2026 (Data Science & AI) and UGC NET (Computer Science & Applications).',
  },
  {
    keywords: ['project', 'mapmywork', 'campushire', 'skill', 'python', 'sql', 'knime', 'gis'],
    answer:
      'Her key projects include: (1) CAG Remote Audit & Data Integration Pipeline (KNIME, Python, REST APIs, AWS S3), (2) MapMyWork Geospatial Workforce Intelligence (Python, GeoPandas, Folium), and (3) CampusHire SQL Placement Verification Engine.',
  },
];

export const AskKasakDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'kasak',
      text: "Hi! I'm Kasak's Figma Canvas Inspect Assistant. Ask me anything about her work at CAG of India, GATE 2026 & UGC NET credentials, or her book 'Hello AI'.",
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
      : 'Kasak is a B.Tech AI & Data Science graduate (94.5%), GATE 2026 & UGC NET qualified, published author of "Hello AI" (ISBN 9999331718), and Young Professional in Data Analytics & Remote Audit at CAG of India. Reach her directly at arorakasak2005@gmail.com!';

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
      {/* Floating Figma Comment Trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-10 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1E1E1E] px-4 py-2.5 font-mono text-xs font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:border-[#0D99FF]"
        aria-label="Open Figma Canvas Inspect Assistant"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0D99FF] text-white">
          <MessageSquare className="h-3 w-3" />
        </span>
        <span>Inspect // Ask Kasak</span>
      </button>

      {/* Modal Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/40 p-4 sm:p-6">
          <div className="flex h-[480px] w-full max-w-md flex-col overflow-hidden rounded-lg border-2 border-[#0D99FF] bg-white shadow-2xl">
            {/* Dark Figma Header */}
            <div className="flex items-center justify-between bg-[#1E1E1E] px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#0D99FF]" />
                <span className="font-mono text-xs font-bold">
                  Comment #01 // Ask_Kasak_Inspector
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded p-1 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-[#F5F5F7] p-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#0D99FF] font-medium text-white'
                        : 'border border-black/10 bg-white text-[#1E1E1E]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Quick Prompts */}
              <div className="pt-2">
                <div className="mb-1.5 font-mono text-[10px] uppercase text-[#6E6E73]">
                  Quick Inspect Queries:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleAsk(q)}
                      className="rounded border border-black/15 bg-white px-2.5 py-1 text-left font-mono text-[10px] font-medium text-[#1E1E1E] transition-colors hover:border-[#0D99FF] hover:text-[#0D99FF]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAsk(input);
              }}
              className="flex items-center gap-2 border-t border-black/10 bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about CAG audit, GATE 2026, Hello AI..."
                className="flex-1 rounded border border-black/15 bg-[#F5F5F7] px-3 py-2 text-xs text-[#1E1E1E] placeholder-[#6E6E73] focus:border-[#0D99FF] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded bg-[#0D99FF] p-2 text-white hover:bg-[#0D99FF]/90"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AskKasakDrawer;
