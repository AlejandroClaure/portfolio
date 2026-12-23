import { useCallback, useState } from 'react';
import { LocaleProvider } from './context/LocaleContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { AboutApproach } from './components/sections/AboutApproach';
import { TechStack } from './components/sections/TechStack';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { CaseStudyModal } from './components/sections/CaseStudyModal';
import { PROJECTS } from './data/projects';
import type { ProjectCaseStudy } from './types/portfolio';

function PortfolioContent() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedProject: ProjectCaseStudy | null =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

  const handleNavigate = useCallback((direction: 'prev' | 'next') => {
    setSelectedProjectId((currentId) => {
      if (!currentId) return null;
      const idx = PROJECTS.findIndex((p) => p.id === currentId);
      if (idx === -1) return null;
      const nextIdx =
        direction === 'next'
          ? (idx + 1) % PROJECTS.length
          : (idx - 1 + PROJECTS.length) % PROJECTS.length;
      return PROJECTS[nextIdx].id;
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Projects onSelectProject={(p) => setSelectedProjectId(p.id)} />
        <AboutApproach />
        <TechStack />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <PortfolioContent />
    </LocaleProvider>
  );
}
