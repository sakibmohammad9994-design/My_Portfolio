import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight, Copy, Check, Sparkles, Volume2, VolumeX, Compass, Terminal, X } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';
import { audioEngine } from '../utils/audioEngine';

interface AtelierCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenAI: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

const AtelierCommandPalette: React.FC<AtelierCommandPaletteProps> = ({
  open,
  onClose,
  onOpenAI,
  audioEnabled,
  onToggleAudio,
}) => {
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const jumpTo = (id: string) => {
    audioEngine.playClick();
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard?.writeText(value);
      audioEngine.playHarmonic();
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore
    }
  };

  const items: CommandItem[] = useMemo(() => [
    {
      id: 'ai',
      group: 'Intelligence',
      label: 'Ask Aether — Sakib AI Concierge',
      hint: 'Interactive Assistant',
      icon: <Sparkles className="w-4 h-4 text-[#38bdf8]" />,
      action: () => {
        audioEngine.playClick();
        onClose();
        onOpenAI();
      },
    },
    {
      id: 'audio',
      group: 'Atmosphere',
      label: audioEnabled ? 'Mute Tactile Sound Effects' : 'Enable Tactile Sound Effects',
      hint: audioEnabled ? 'ON' : 'OFF',
      icon: audioEnabled ? <Volume2 className="w-4 h-4 text-[#ff5a1f]" /> : <VolumeX className="w-4 h-4 text-white/50" />,
      action: onToggleAudio,
    },
    {
      id: 'nav-hero',
      group: 'Navigation',
      label: '00 // Cinematic Scrollytelling Hero',
      hint: 'Top',
      icon: <Compass className="w-4 h-4 text-[#38bdf8]" />,
      action: () => jumpTo('hero'),
    },
    {
      id: 'nav-projects',
      group: 'Navigation',
      label: '01 // Featured Case Studies',
      hint: '3 Live Apps',
      icon: <Compass className="w-4 h-4 text-[#ff5a1f]" />,
      action: () => jumpTo('projects'),
    },
    {
      id: 'nav-research',
      group: 'Navigation',
      label: '02 // Applied AI Lab & Tech Stack',
      hint: 'RAG · Full-Stack',
      icon: <Terminal className="w-4 h-4 text-[#38bdf8]" />,
      action: () => jumpTo('research'),
    },
    {
      id: 'nav-ledger',
      group: 'Navigation',
      label: '03 // Experience & Academic Credentials',
      hint: 'IIUC CSE',
      icon: <Compass className="w-4 h-4 text-[#ff5a1f]" />,
      action: () => jumpTo('ledger'),
    },
    {
      id: 'nav-contact',
      group: 'Navigation',
      label: '04 // Direct Dispatch & Contact',
      hint: 'Connect',
      icon: <Compass className="w-4 h-4 text-[#38bdf8]" />,
      action: () => jumpTo('contact'),
    },
    ...PROJECTS_DATA.filter((p) => p.liveUrl).map((p) => ({
      id: `live-${p.id}`,
      group: 'Live Deployments',
      label: `Launch ${p.title}`,
      hint: 'Live App ↗',
      icon: <ArrowUpRight className="w-4 h-4 text-[#fb923c]" />,
      action: () => {
        audioEngine.playClick();
        window.open(p.liveUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    })),
    {
      id: 'copy-email',
      group: 'Direct Actions',
      label: copiedKey === 'email' ? 'Copied deltaframex@gmail.com!' : `Copy Email (${PERSONAL_INFO.emailPrimary})`,
      hint: 'Clipboard',
      icon: copiedKey === 'email' ? <Check className="w-4 h-4 text-[#38bdf8]" /> : <Copy className="w-4 h-4 text-white/60" />,
      action: () => copyText('email', PERSONAL_INFO.emailPrimary),
    },
    {
      id: 'copy-phone',
      group: 'Direct Actions',
      label: copiedKey === 'phone' ? 'Copied Phone Number!' : `Copy Phone (${PERSONAL_INFO.phone})`,
      hint: 'WhatsApp',
      icon: copiedKey === 'phone' ? <Check className="w-4 h-4 text-[#38bdf8]" /> : <Copy className="w-4 h-4 text-white/60" />,
      action: () => copyText('phone', PERSONAL_INFO.phone),
    },
  ], [audioEnabled, copiedKey, onClose, onOpenAI, onToggleAudio]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        it.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[9600] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Command Palette"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[#0c0e16]/95 border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-[#38bdf8]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or project..."
                className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[54vh] overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-white/40">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-left hover:bg-white/[0.06] border border-transparent hover:border-[#ff5a1f]/30 transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm text-white group-hover:text-[#fdba74] truncate">
                          {item.label}
                        </div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                          {item.group}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-white/55 ml-3 flex-shrink-0">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="px-5 py-3 border-t border-white/10 bg-[#08090e] flex items-center justify-between text-[10px] font-mono text-white/40">
              <span>SAKIB // QUICK COMMAND</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AtelierCommandPalette;
