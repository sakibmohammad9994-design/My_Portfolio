import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import ScrollyCanvas from './components/ScrollyCanvas';
import ProjectsSection from './components/sections/ProjectsSection';
import ResearchAndSkillsSection from './components/sections/ResearchAndSkillsSection';
import LedgerSection from './components/sections/LedgerSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/Footer';
import AtelierCommandPalette from './components/AtelierCommandPalette';
import SakibAIConcierge from './components/SakibAIConcierge';
import { audioEngine } from './utils/audioEngine';

function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const handleToggleAudio = useCallback(() => {
    const next = audioEngine.toggle();
    setAudioEnabled(next);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        audioEngine.playClick();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="bg-[#09090d] min-h-screen text-[#f5f7fa] font-sans overflow-x-clip relative">
      {/* Minimal Floating Top Glass Navbar */}
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenAI={() => setAiOpen((prev) => !prev)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      {/* Core Scrollytelling Architecture: 500vh Sticky 60fps HTML5 Canvas + Parallax Overlays */}
      <main className="relative z-10 w-full">
        <ScrollyCanvas onOpenAI={() => setAiOpen(true)} />

        {/* Seamless Post-Scroll Glassmorphic Showcase */}
        <div className="relative bg-[#09090d] z-20">
          <ProjectsSection />
          <ResearchAndSkillsSection />
          <LedgerSection />
          <ContactSection />
        </div>
      </main>

      {/* Dual-Tone Monumental Footer */}
      <Footer />

      {/* ⌘K Command Palette */}
      <AtelierCommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenAI={() => setAiOpen(true)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      {/* Floating Aether AI Concierge */}
      <SakibAIConcierge open={aiOpen} onToggle={() => setAiOpen((prev) => !prev)} />
    </div>
  );
}

export default App;
