import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, ArrowUpRight, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';
import { scrollToId } from '../utils/scroll';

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

  if (q.includes('aetheric') || q.includes('flagship') || q.includes('project') || q.includes('work')) {
    return {
      text: `Sakib has shipped 3 flagship production systems:\n\n1. **Aetheric Intelligence** — AI Academic Research & Citation Acceleration Platform using React 19, Google Gemini SDK, Node/Express, PostgreSQL + pgvector RAG, and Crossref/Semantic Scholar APIs.\n2. **Aysha Tower Arena** — Real-time EA FC 25 esports hub with sub-100ms WebSocket scoreboards and Supabase.\n3. **Personal Habit Tracker** — Offline-first PWA with Firebase Firestore sync & custom Canvas streak heatmaps.`,
      action: { label: 'Jump to Selected Work', target: 'projects' },
    };
  }

  if (q.includes('stack') || q.includes('skill') || q.includes('rag') || q.includes('ai') || q.includes('tech')) {
    return {
      text: `Sakib specializes in **Full-Stack Web Engineering & Applied AI**:\n• **Frontend**: React 19, TypeScript, Tailwind CSS\n• **Backend**: Node.js, Express, Django, WebSockets, Serverless APIs\n• **AI & Vector Data**: Google Gemini API / GenAI SDK, RAG Architecture, PostgreSQL + pgvector, Supabase, Firestore\n• **Core CS**: C, C++ (STL), Python, Java`,
      action: { label: 'Inspect AI & Stack', target: 'research' },
    };
  }

  if (q.includes('edu') || q.includes('gpa') || q.includes('cgpa') || q.includes('iiuc') || q.includes('university')) {
    return {
      text: `Sakib is a **Final-Semester (8th Semester) B.Sc. CSE undergraduate** at **International Islamic University Chittagong (IIUC)** maintaining a **CGPA above 3.00**.\n\nPrior academic record:\n• **HSC** — GPA 5.00 (A+), Hazera Taju Degree College\n• **SSC** — Distinction, Nasirabad Govt. Boys' High School\n• **JSC & PSC** — Perfect GPA 5.00 (A+)`,
      action: { label: 'View Credentials', target: 'ledger' },
    };
  }

  if (q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('whatsapp')) {
    return {
      text: `Sakib is **open for 2026 Full-Stack / AI Engineering roles** and select flagship builds!\n\n• **Email**: ${PERSONAL_INFO.emailPrimary}\n• **Phone / WhatsApp**: +88 ${PERSONAL_INFO.phone}\n• **Base**: Chittagong, Bangladesh (UTC+6 — global remote ready)`,
      action: { label: 'Copy Primary Email', copy: PERSONAL_INFO.emailPrimary },
    };
  }

  return {
    text: `**Abdullah Al Sakib** is a Creative Developer, Full-Stack Engineer, and Applied AI builder from Chittagong (Final-Year CSE at IIUC). Ask me about his **3 live production apps**, **RAG + Gemini architecture**, **academic credentials**, or **direct contact**!`,
    action: { label: 'Explore Selected Work', target: 'projects' },
  };
}

const SakibAIConcierge: React.FC<SakibAIConciergeProps> = ({ open, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: `Hey! I'm **Aether**, Sakib's interactive AI concierge. Ask me about his flagship AI platforms, tech stack, IIUC credentials, or how to hire him.`,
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
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: trimmed }]);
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
    }, 280);
  };

  const handleAction = async (action: NonNullable<ChatMessage['action']>) => {
    audioEngine.playClick();
    if (action.copy) {
      try {
        await navigator.clipboard?.writeText(action.copy);
      } catch {
        // fallback
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
      return;
    }
    if (action.url) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (action.target) {
      onToggle();
      scrollToId(action.target);
    }
  };

  const renderBoldText = (text: string) =>
    text.split('\n').map((line, i) => (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {line.split(/(\*\*.*?\*\*)/g).map((seg, j) =>
          seg.startsWith('**') && seg.endsWith('**') ? (
            <strong key={j} className="text-white font-semibold">
              {seg.slice(2, -2)}
            </strong>
          ) : (
            <React.Fragment key={j}>{seg}</React.Fragment>
          )
        )}
      </p>
    ));

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Aether AI Concierge"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="mb-3 w-[min(365px,92vw)] rounded-3xl bg-[#0b0d15] border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-[#0e1526] to-[#170f10]">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8 rounded-full flex items-center justify-center bg-[#09090d] border border-[#38bdf8]/45">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
                </div>
                <div>
                  <div className="text-xs font-mono tracking-[0.16em] uppercase text-white flex items-center gap-1.5">
                    <span>AETHER AI</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#ff5a1f]/20 text-[#fdba74]">LIVE</span>
                  </div>
                  <div className="text-[11px] text-white/60">Sakib&apos;s Interactive Concierge</div>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggle}
                aria-label="Close Aether AI"
                className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 h-[270px] overflow-y-auto space-y-3 text-xs leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-br from-[#ff5a1f] to-[#ea580c] text-white font-medium'
                        : 'bg-white/[0.06] border border-white/[0.09] text-white/85'
                    }`}
                  >
                    {renderBoldText(msg.text)}
                  </div>
                  {msg.action && (
                    <button
                      type="button"
                      onClick={() => handleAction(msg.action!)}
                      className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#38bdf8]/15 border border-[#38bdf8]/40 text-[11px] font-mono text-[#bae6fd] hover:bg-[#38bdf8]/25 transition-colors active:scale-95"
                    >
                      {msg.action.copy ? (
                        copiedEmail ? <Check className="w-3 h-3 text-[#38bdf8]" /> : <Copy className="w-3 h-3" />
                      ) : (
                        <ArrowUpRight className="w-3 h-3" />
                      )}
                      <span>{msg.action.copy && copiedEmail ? 'Email Copied!' : msg.action.label}</span>
                    </button>
                  )}
                </div>
              ))}
              {thinking && (
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-white/[0.06] border border-white/[0.09] w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a1f] animate-bounce [animation-delay:240ms]" />
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="px-4 pb-2.5 flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendPrompt(chip)}
                  className="px-2.5 py-1.5 rounded-full bg-white/[0.06] border border-white/12 hover:border-[#ff5a1f]/55 text-[10px] font-mono text-white/80 hover:text-white whitespace-nowrap transition-colors active:scale-95"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="p-3 border-t border-white/10 bg-[#08090e] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Sakib..."
                className="flex-1 bg-white/[0.06] border border-white/12 focus:border-[#38bdf8]/60 rounded-full px-4 py-2 text-xs text-white placeholder-white/40 outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#ff5a1f] text-white hover:bg-[#ea580c] flex items-center justify-center flex-shrink-0 transition-colors active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => {
          audioEngine.playClick();
          onToggle();
        }}
        aria-label={open ? 'Close Aether AI' : 'Open Aether AI Concierge'}
        className="group relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#0c0e16] border border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.8)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
      >
        <span className="absolute -inset-1 rounded-full border border-dashed border-[#ff5a1f]/45 animate-orbital-slow pointer-events-none" />
        <span className="absolute inset-1 rounded-full border border-[#38bdf8]/40 animate-orbital-reverse pointer-events-none" />
        <Sparkles className="w-5 h-5 text-white group-hover:text-[#38bdf8] transition-colors relative z-10" />
        <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#ff5a1f] border-2 border-[#09090d]" />
      </button>
    </div>
  );
};

export default SakibAIConcierge;
