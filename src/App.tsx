import React from 'react';
import Navbar from './components/Navbar';
import AmbientCanvas from './components/AmbientCanvas';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import SkillsSection from './components/sections/SkillsSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#0a0a09] min-h-screen text-[#f2efe7] selection:bg-[#f2efe7] selection:text-[#0a0a09] font-sans overflow-x-hidden relative">
      
      {/* Interactive 3D Ambient Dimension Canvas */}
      <AmbientCanvas />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10 flex flex-col items-center">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      {/* Monumental Sign-off Footer */}
      <Footer />
    </div>
  );
}

export default App;
