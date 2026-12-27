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
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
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
      // ignore clipboard errors
    }
  };

  const items: CommandItem[] = useMemo(() => [
    {
      id: 'ai',
      group: 'Intelligence',
      label: 'Ask Aether — Sakib AI Concierge',
      hint: 'Interactive Assistant',
      icon: <Sparkles className="w-4 h-4 text-[#6de4d4]" />,
      action: () => {
        audioEngine.playClick();
        onClose();
        onOpenAI();
      },
    },
    {
      id: 'audio',
      group: 'Atmosphere',
      label: audioEnabled ? 'Mute Tactile Sound Design' : 'Enable Tactile Sound Design',
      hint: audioEnabled ? 'Currently ON' : 'Currently OFF',
      icon: audioEnabled ? <Volume2 className="w-4 h-4 text-[#d8b982]" /> : <VolumeX className="w-4 h-4 text-[#9c978d]" />,
      action: () => {
        onToggleAudio();
      },
    },
    {
      id: 'nav-hero',
      group: 'Navigation',
      label: '00 // Opening Monolith (Hero)',
      hint: 'Section',
      icon: <Compass className="w-4 h-4 text-[#d8b982]" />,
      action: () => jumpTo('hero'),
    },
    {
      id: 'nav-about',
      group: 'Navigation',
      label: '01 // Dossier & Editorial Filmstrip',
      hint: 'About Sakib',
      icon: <Compass className="w-4 h-4 text-[#d8b982]" />,
      action: () => jumpTo('about'),
    },
    {
      id: 'nav-projects',
      group: 'Navigation',
      label: '02 // Selected Works Exhibition',
      hint: '3 Live Systems',
      icon: <Compass className="w-4 h-4 text-[#d8b982]" />,
      action: () => jumpTo('projects'),
    },
    {
      id: 'nav-research',
      group: 'Navigation',
      label: '03 // AI Research Lab & Tech Matrix',
      hint: 'RAG · Full-Stack',
      icon: <Terminal className="w-4 h-4 text-[#6de4d4]" />,
      action: () => jumpTo('research'),
    },
    {
      id: 'nav-ledger',
      group: 'Navigation',
      label: '04 // Experience & Academic Credentials',
      hint: 'IIUC CSE · Honors',
      icon: <Compass className="w-4 h-4 text-[#d8b982]" />,
      action: () => jumpTo('ledger'),
    },
    {
      id: 'nav-contact',
      group: 'Navigation',
      label: '05 // Direct Dispatch & Message Composer',
      hint: 'Connect',
      icon: <Compass className="w-4 h-4 text-[#d8b982]" />,
      action: () => jumpTo('contact'),
    },
    ...PROJECTS_DATA.filter((p) => p.liveUrl).map((p) => ({
      id: `live-${p.id}`,
      group: 'Live Deployments',
      label: `Launch ${p.title}`,
      hint: 'Opens Live App ↗',
      icon: <ArrowUpRight className="w-4 h-4 text-[#f2dab0]" />,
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
      icon: copiedKey === 'email' ? <Check className="w-4 h-4 text-[#6de4d4]" /> : <Copy className="w-4 h-4 text-[#9c978d]" />,
      action: () => copyText('email', PERSONAL_INFO.emailPrimary),
    },
    {
      id: 'copy-phone',
      group: 'Direct Actions',
      label: copiedKey === 'phone' ? 'Copied Phone Number!' : `Copy Phone (${PERSONAL_INFO.phone})`,
      hint: 'WhatsApp / Direct',
      icon: copiedKey === 'phone' ? <Check className="w-4 h-4 text-[#6de4d4]" /> : <Copy className="w-4 h-4 text-[#9c978d]" />,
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
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[9500] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Atelier Quick Command Palette"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl bg-[#0d0d11]/95 border border-[#d8b982]/25 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#f4f0e8]/[0.08]">
              <Search className="w-4 h-4 text-[#d8b982]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or project..."
                className="w-full bg-transparent text-sm text-[#f4f0e8] placeholder-[#615d56] outline-none font-sans"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-full text-[#9c978d] hover:text-[#f4f0e8] hover:bg-white/5"
                aria-label="Close command palette"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[54vh] overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs font-mono text-[#615d56]">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-left hover:bg-[#d8b982]/10 border border-transparent hover:border-[#d8b982]/20 transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-xl bg-[#141419] border border-[#f4f0e8]/[0.06] flex items-center justify-center flex-shrink-0">
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-sans text-[#f4f0e8] group-hover:text-[#f2dab0] truncate">
                          {item.label}
                        </div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#615d56]">
                          {item.group}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-[#9c978d] ml-3 flex-shrink-0">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-5 py-3 border-t border-[#f4f0e8]/[0.07] bg-[#08080a] flex items-center justify-between text-[10px] font-mono text-[#615d56]">
              <span>SAKIB.OS // QUICK COMMAND</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AtelierCommandPalette;
