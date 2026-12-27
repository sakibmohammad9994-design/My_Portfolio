import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import CinematicPreloader from './components/CinematicPreloader';
import MagneticCursor from './components/MagneticCursor';
import Navbar from './components/Navbar';
import AtelierCommandPalette from './components/AtelierCommandPalette';
import SakibAIConcierge from './components/SakibAIConcierge';
import KineticMarquee from './components/KineticMarquee';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ResearchAndSkillsSection from './components/sections/ResearchAndSkillsSection';
import LedgerSection from './components/sections/LedgerSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/Footer';
import { audioEngine } from './utils/audioEngine';

const WebGLShaderCanvas = lazy(() => import('./components/WebGLShaderCanvas'));

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const handleToggleAudio = useCallback(() => {
    const next = audioEngine.toggle();
    setAudioEnabled(next);
  }, []);

  // Global Cmd/Ctrl+K shortcut for Atelier Command Palette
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
    <div className="bg-[#060607] min-h-screen text-[#f4f0e8] font-sans overflow-x-hidden relative">
      {/* Split-Curtain Luxury Preloader */}
      {!preloaderDone && <CinematicPreloader onComplete={() => setPreloaderDone(true)} />}

      {/* Custom Contextual Magnetic Cursor (Desktop Fine Pointer) */}
      <MagneticCursor />

      {/* Real-Time Three.js Custom GLSL Liquid Obsidian & Champagne Sculpture */}
      <Suspense fallback={null}>
        <WebGLShaderCanvas />
      </Suspense>

      {/* Editorial Masthead + Floating Spatial Glass Dock */}
      <Navbar
        onOpenCommand={() => setCommandOpen(true)}
        onOpenAI={() => setAiOpen((prev) => !prev)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      {/* Main Architectural Narrative Flow */}
      <main className="relative z-10 flex flex-col items-center">
        <HeroSection onOpenAI={() => setAiOpen(true)} />
        <KineticMarquee />
        <AboutSection />
        <ProjectsSection />
        <ResearchAndSkillsSection />
        <LedgerSection />
        <ContactSection />
      </main>

      {/* Monumental Kinetic Sign-off */}
      <Footer />

      {/* ⌘K Command Palette */}
      <AtelierCommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenAI={() => setAiOpen(true)}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
      />

      {/* Interactive Orbital AI Concierge — Aether */}
      <SakibAIConcierge open={aiOpen} onToggle={() => setAiOpen((prev) => !prev)} />
    </div>
  );
}

export default App;
