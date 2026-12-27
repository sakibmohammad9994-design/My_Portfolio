import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, ArrowUpRight, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA, EDUCATION_DATA, SKILLS_DATA } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

interface SakibAIConciergeProps {
  open: boolean;
  onToggle: () => void;
}

interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
  action?: { label: string; target?: string; url?: string; copy?: string };
}

const QUICK_PROMPTS = [
  'Tell me about Sakib',
  'Flagship AI project?',
  'Core tech stack & RAG',
  'Education & GPA',
  'How to hire / contact?',
];

function generateSmartReply(input: string): { text: string; action?: ChatMessage['action'] } {
  const q = input.toLowerCase();

  if (q.includes('aetheric') || q.includes('flagship') || q.includes('project') || q.includes('work') || q.includes('portfolio')) {
    return {
      text: `Sakib has shipped 3 flagship production systems:\n\n1. **Aetheric Intelligence** — AI Academic Research & Citation Acceleration Platform built with React 19, Google Gemini SDK, Node/Express, PostgreSQL + pgvector RAG, and live Crossref/Semantic Scholar ingestion.\n2. **Aysha Tower Arena** — Real-time EA FC 25 esports tournament engine with sub-100ms WebSocket scoreboards and Supabase.\n3. **Personal Habit Tracker** — Offline-first PWA with Firebase Firestore sync & custom HTML5 Canvas heatmaps.`,
      action: { label: 'Jump to Exhibition', target: 'projects' },
    };
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('rag') || q.includes('ai') || q.includes('tech') || q.includes('react')) {
    return {
      text: `Sakib specializes in **Full-Stack Web Architecture & Applied AI**:\n• **Frontend**: React 19, TypeScript, Tailwind CSS, Three.js / WebGL\n• **Backend**: Node.js, Express, Django, WebSockets, Serverless APIs\n• **AI & Data**: Google Gemini API / GenAI SDK, RAG Architecture, PostgreSQL + pgvector embeddings, Supabase, Firebase Firestore\n• **Core CS**: C, C++ (STL), Python, Java`,
      action: { label: 'Inspect AI Lab & Stack', target: 'research' },
    };
  }

  if (q.includes('edu') || q.includes('gpa') || q.includes('cgpa') || q.includes('iiuc') || q.includes('university') || q.includes('school')) {
    return {
      text: `Sakib is a **Final-Semester (8th Semester) B.Sc. CSE undergraduate** at **International Islamic University Chittagong (IIUC)** maintaining a **CGPA above 3.00**.\n\nPrior academic standing:\n• **HSC** — GPA 5.00 (A+), Hazera Taju Degree College\n• **SSC** — Distinction, Nasirabad Govt. Boys' High School\n• **JSC & PSC** — Perfect GPA 5.00 (A+)`,
      action: { label: 'View Credentials Ledger', target: 'ledger' },
    };
  }

  if (q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('whatsapp') || q.includes('available')) {
    return {
      text: `Sakib is **open for 2026 Full-Stack / AI Engineering roles** and select high-impact freelance builds!\n\n• **Email**: ${PERSONAL_INFO.emailPrimary}\n• **Phone / WhatsApp**: ${PERSONAL_INFO.phone}\n• **Base**: Chittagong, Bangladesh (UTC+6 — available globally remote)`,
      action: { label: 'Copy Primary Email', copy: PERSONAL_INFO.emailPrimary },
    };
  }

  if (q.includes('who') || q.includes('about') || q.includes('sakib') || q.includes('hello') || q.includes('hi')) {
    return {
      text: `**Abdullah Al Sakib** is a Full-Stack Developer, AI Systems Builder, and Final-Year CSE student at IIUC in Chittagong. He combines strong foundational CS engineering (C++/Python/distributed systems) with modern React 19, PostgreSQL/pgvector RAG pipelines, and studio-grade craft.`,
      action: { label: 'Read Full Dossier', target: 'about' },
    };
  }

  return {
    text: `I'm **Aether**, Sakib's interactive atelier concierge. I can brief you on his **3 shipped production systems**, his **RAG + Google Gemini AI work**, his **IIUC CSE academic credentials**, or copy his **direct contact details**. What would you like to explore?`,
    action: { label: 'Explore Selected Works', target: 'projects' },
  };
}

const SakibAIConcierge: React.FC<SakibAIConciergeProps> = ({ open, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: `Welcome to Atelier Sakib. I'm **Aether**, Sakib's digital concierge. Ask me about his AI platforms, RAG stack, IIUC credentials, or how to collaborate.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking, open]);

  const sendPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    audioEngine.playClick();
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    setTimeout(() => {
      const reply = generateSmartReply(trimmed);
      audioEngine.playHarmonic();
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'ai', text: reply.text, action: reply.action },
      ]);
      setThinking(false);
    }, 420);
  };

  const handleAction = async (action: NonNullable<ChatMessage['action']>) => {
    audioEngine.playClick();
    if (action.copy) {
      await navigator.clipboard?.writeText(action.copy);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
      return;
    }
    if (action.url) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (action.target) {
      const el = document.getElementById(action.target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderBoldText = (text: string) => {
    return text.split('\n').map((line, i) => (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {line.split(/(\*\*.*?\*\*)/g).map((seg, j) =>
          seg.startsWith('**') && seg.endsWith('**') ? (
            <strong key={j} className="text-[#f4f0e8] font-semibold">
              {seg.slice(2, -2)}
            </strong>
          ) : (
            <React.Fragment key={j}>{seg}</React.Fragment>
          )
        )}
      </p>
    ));
  };

  // Avoid unused import warnings while ensuring data consistency
  void PROJECTS_DATA;
  void EDUCATION_DATA;
  void SKILLS_DATA;

  return (
    <div className="fixed bottom-[76px] sm:bottom-6 right-4 sm:right-7 z-50 flex flex-col items-end">
      {/* Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[min(370px,90vw)] rounded-3xl bg-[#0c0c10]/95 border border-[#d8b982]/30 backdrop-blur-2xl shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#f4f0e8]/[0.08] flex items-center justify-between bg-gradient-to-r from-[#131319] to-[#0c0c10]">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8 rounded-full flex items-center justify-center bg-[#060607] border border-[#d8b982]/40">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6de4d4] shadow-[0_0_12px_#6de4d4]" />
                  <span className="absolute inset-0 rounded-full border border-[#6de4d4]/40 animate-ping opacity-30" />
                </div>
                <div>
                  <div className="text-xs font-mono tracking-[0.16em] uppercase text-[#f4f0e8] flex items-center gap-1.5">
                    <span>AETHER AI</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#6de4d4]/15 text-[#6de4d4]">LIVE</span>
                  </div>
                  <div className="text-[11px] font-sans text-[#9c978d]">Sakib's Interactive Concierge</div>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggle}
                className="p-1.5 rounded-full text-[#9c978d] hover:text-[#f4f0e8] hover:bg-white/5"
                aria-label="Close AI Concierge"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 h-[290px] overflow-y-auto space-y-3 text-xs font-sans leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-[#f4f0e8] to-[#e5cfa8] text-[#060607] font-medium'
                        : 'bg-[#15151b] border border-[#f4f0e8]/[0.07] text-[#c8c2b7]'
                    }`}
                  >
                    {renderBoldText(msg.text)}
                  </div>
                  {msg.action && (
                    <button
                      type="button"
                      onClick={() => handleAction(msg.action!)}
                      className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d8b982]/12 border border-[#d8b982]/35 text-[11px] font-mono text-[#f2dab0] hover:bg-[#d8b982]/25 transition-colors"
                    >
                      {msg.action.copy ? (
                        copiedEmail ? <Check className="w-3 h-3 text-[#6de4d4]" /> : <Copy className="w-3 h-3" />
                      ) : (
                        <ArrowUpRight className="w-3 h-3" />
                      )}
                      <span>{msg.action.copy && copiedEmail ? 'Email Copied!' : msg.action.label}</span>
                    </button>
                  )}
                </div>
              ))}
              {thinking && (
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-[#15151b] border border-[#f4f0e8]/[0.07] w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6de4d4] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d8b982] animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f4f0e8] animate-bounce [animation-delay:240ms]" />
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-4 pb-2.5 flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendPrompt(chip)}
                  className="px-2.5 py-1 rounded-full bg-[#15151b] border border-[#f4f0e8]/10 hover:border-[#d8b982]/45 text-[10px] font-mono text-[#c8c2b7] hover:text-[#f2dab0] whitespace-nowrap transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="p-3 border-t border-[#f4f0e8]/[0.08] bg-[#08080b] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Sakib..."
                className="flex-1 bg-[#121217] border border-[#f4f0e8]/10 focus:border-[#d8b982]/50 rounded-full px-4 py-2 text-xs text-[#f4f0e8] placeholder-[#615d56] outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-8 h-8 rounded-full bg-[#f4f0e8] text-[#060607] hover:bg-[#e5cfa8] flex items-center justify-center flex-shrink-0 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Orbital AI Orb Trigger */}
      <button
        type="button"
        onClick={() => {
          audioEngine.playClick();
          onToggle();
        }}
        data-cursor={open ? 'CLOSE' : 'AETHER AI'}
        aria-label={open ? 'Close Aether AI' : 'Open Aether AI Concierge'}
        className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0b0b0f]/95 border border-[#d8b982]/45 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.8)] flex items-center justify-center hover:scale-105 transition-transform"
      >
        {/* Spinning Luxury Orbital Rings */}
        <span className="absolute -inset-1 rounded-full border border-dashed border-[#d8b982]/35 animate-orbital-slow pointer-events-none" />
        <span className="absolute inset-1 rounded-full border border-[#6de4d4]/30 animate-orbital-reverse pointer-events-none" />
        <Sparkles className="w-5 h-5 text-[#f2dab0] group-hover:text-[#6de4d4] transition-colors relative z-10" />
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#6de4d4] border-2 border-[#060607]" />
      </button>
    </div>
  );
};

export default SakibAIConcierge;
