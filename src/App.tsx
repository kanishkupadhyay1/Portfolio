import { useCallback, useEffect, useRef, useState } from 'react';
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
  const lenisRef = useRef<Lenis | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  // Single crisp Lenis instance with autoRaf: true (no duplicate manual RAF loop!)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.14,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while modals/drawers are open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (activeProject || activeLightbox) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [activeProject, activeLightbox]);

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

          {/* Static pure multi-stop radial-gradient ambient mesh (zero blur(), zero SVG grain!) */}
          <div className="chromatic-mesh-bg" aria-hidden="true" />

          {/* Fast pure-transform preloader (unmounts cleanly after wipe) */}
          <Preloader onComplete={handlePreloaderComplete} />

          {/* Single unified sleeping-RAF custom cursor */}
          <CustomCursor />

          <Navbar />

          <main className="relative z-10">
            <Hero onOpenLightbox={setActiveLightbox} startReveal={heroReady} />
            <AboutPhotos onOpenLightbox={setActiveLightbox} />
            <ExperienceSpotlight />
            <FeaturedProjects
              selectedSkills={selectedSkills}
              onClearSkills={() => setSelectedSkills([])}
              onSelectProject={setActiveProject}
              onLayoutChange={() => lenisRef.current?.resize()}
            />
            <StackExplorer
              selectedSkills={selectedSkills}
              onChangeSkills={setSelectedSkills}
            />
            <ArchiveAndAchievements selectedSkills={selectedSkills} />
          </main>

          <ContactFooter />

          <ProjectDrawer project={activeProject} onClose={() => setActiveProject(null)} />
          <PhotoLightbox slot={activeLightbox} onClose={() => setActiveLightbox(null)} />
        </CursorProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
