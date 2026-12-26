import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './components/theme/ThemeProvider';
import { CursorProvider } from './components/cursor/CursorProvider';
import { CustomCursor } from './components/cursor/CustomCursor';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { AboutPhotos } from './components/sections/AboutPhotos';
import { ExperienceSpotlight } from './components/sections/ExperienceSpotlight';
import { FeaturedProjects } from './components/sections/FeaturedProjects';
import { StackExplorer } from './components/sections/StackExplorer';
import { ArchiveAndAchievements } from './components/sections/ArchiveAndAchievements';
import { ContactFooter } from './components/sections/ContactFooter';
import { ProjectDrawer } from './components/ui/ProjectDrawer';
import { PhotoLightbox } from './components/ui/PhotoFrame';
import { Preloader } from './components/ui/Preloader';
import type { ProjectItem } from './data/projects';
import type { PhotoSlot } from './data/profile';

export default function App() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeLightbox, setActiveLightbox] = useState<PhotoSlot | null>(null);
  const [heroReady, setHeroReady] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  // Initialize Lenis smooth scrolling (disabled under prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CursorProvider>
          <a
            href="#projects"
            className="font-mono-tech sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[250] focus:rounded-full focus:bg-[#7C3AED] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
          >
            Skip to projects
          </a>

          {/* Chromatic ambient mesh backdrop (rich in both Light & Dark modes) */}
          <div className="chromatic-mesh-bg" aria-hidden="true" />

          {/* Subtle tactile film-grain overlay */}
          <div className="film-grain" aria-hidden="true" />

          {/* Fast architectural preloader */}
          <Preloader onComplete={handlePreloaderComplete} />

          {/* Theme-aware context-aware custom cursor */}
          <CustomCursor />

          {/* Floating glass navbar with Sun/Moon theme toggle */}
          <Navbar />

          <main className="relative z-10">
            <Hero onOpenLightbox={setActiveLightbox} startReveal={heroReady} />
            <AboutPhotos onOpenLightbox={setActiveLightbox} />
            <ExperienceSpotlight />
            <FeaturedProjects
              selectedSkills={selectedSkills}
              onClearSkills={() => setSelectedSkills([])}
              onSelectProject={setActiveProject}
            />
            <StackExplorer
              selectedSkills={selectedSkills}
              onChangeSkills={setSelectedSkills}
            />
            <ArchiveAndAchievements selectedSkills={selectedSkills} />
          </main>

          <ContactFooter />

          {/* Slide-over Case Study Drawer */}
          <ProjectDrawer project={activeProject} onClose={() => setActiveProject(null)} />

          {/* Photo / Sticker Lightbox with Magnifier lens */}
          <PhotoLightbox slot={activeLightbox} onClose={() => setActiveLightbox(null)} />
        </CursorProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
