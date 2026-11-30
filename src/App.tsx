import { useMemo } from 'react';
import { portfolioData } from './data/portfolio';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HackathonSection } from './components/HackathonSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CuriositySection } from './components/CuriositySection';
import { CreativeWorkSection } from './components/CreativeWorkSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const sectionIds = useMemo(
    () => portfolioData.navigation.map((item) => item.id),
    []
  );
  const activeSection = useScrollSpy(sectionIds);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page-shell">
      <CustomCursor />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        {/* Content Hierarchy:
            1. Identity & Hero (Computer Engineering Student)
            2. About
            3. Experience (NASA Space Apps 2026 & Hult Prize)
            4. Hackathon Participation
            5. Technical Projects
            6. Current Skills
            7. Things I'm Curious About (Learning Wishlist)
            8. Smaller Creative Work (Secondary)
            9. Instagram Promo
            10. Contact */}
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <HackathonSection />
        <ProjectsSection />
        <SkillsSection />
        <CuriositySection />
        <CreativeWorkSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
