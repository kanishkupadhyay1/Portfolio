import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Code2, Mail } from 'lucide-react';
import { PHOTO_SLOTS, PROFILE, SOCIAL_LINKS, type PhotoSlot } from '../../data/profile';
import { CompassFieldCanvas } from '../canvas/CompassFieldCanvas';
import { MagneticButton } from '../cursor/MagneticButton';
import { useCursorMode } from '../cursor/useCursorMode';
import { EnvelopeHero } from '../ui/EnvelopeHero';
import { useInViewPause } from '../../hooks/useInViewPause';

interface HeroProps {
  onOpenLightbox: (slot: PhotoSlot) => void;
  startReveal: boolean;
}

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  email: Mail,
};

/**
 * High-Performance Hero Section:
 * - Spotlight uses a fixed 560×560 div moved purely via transform: translate3d(...) (zero gradient repaints!)
 * - Pauses all ambient CSS animations automatically when scrolled off-screen via useInViewPause
 * - Zero Framer scroll-linked useScroll() parallax loops overhead
 */
export function Hero({ onOpenLightbox, startReveal }: HeroProps) {
  const { ref: sectionRef } = useInViewPause<HTMLElement>('100px 0px');
  const { isEnhancedActive, prefersReducedMotion } = useCursorMode();

  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handleHeroPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isEnhancedActive || prefersReducedMotion || !sectionRef.current || !spotlightRef.current) {
      return;
    }
    const cx = e.clientX;
    const cy = e.clientY;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const sec = sectionRef.current;
      const spot = spotlightRef.current;
      if (!sec || !spot) return;
      const rect = sec.getBoundingClientRect();
      const x = cx - rect.left - 280;
      const y = cy - rect.top - 280;
      spot.style.opacity = '1';
      spot.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });
  };

  const handleHeroPointerLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={handleHeroPointerLeave}
      className="in-view relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-20"
    >
      <div aria-hidden="true" className="hero-subtle-grid pointer-events-none absolute inset-0" />
      <CompassFieldCanvas />

      {/* Fixed-size GPU-composited Spotlight disc (moved ONLY via translate3d!) */}
      {isEnhancedActive && !prefersReducedMotion && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-[1] h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-300"
          style={{
            willChange: 'transform',
            background:
              'radial-gradient(circle, rgba(124, 58, 237, 0.11) 0%, rgba(6, 182, 212, 0.06) 38%, transparent 70%)',
          }}
        />
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start text-left lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
          >
            <span className="animate-mint-pulse h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.04em] text-[var(--text-secondary)]">
              {PROFILE.eyebrow}
            </span>
          </motion.div>

          {/* Strictly left-aligned Hero h1 with generous line-height & padding so 'y' descenders never clip */}
          <div data-cursor="invert" className="isolate block w-full select-none text-left">
            <h1 className="font-display text-left text-[clamp(2.35rem,7.2vw,6.1rem)] font-bold leading-[1.12] tracking-[-0.035em] text-[var(--text-primary)]">
              <span className="-mb-[0.14em] block overflow-hidden pb-[0.18em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={startReveal ? { y: '0%' } : { y: '105%' }}
                  transition={{ duration: 0.62, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  {PROFILE.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.22em]">
                <motion.span
                  className="inline-block bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#F43F5E] bg-clip-text pb-[0.16em] text-transparent"
                  initial={{ y: '105%' }}
                  animate={startReveal ? { y: '0%' } : { y: '105%' }}
                  transition={{ duration: 0.62, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  {PROFILE.lastName}
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.48, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl text-left text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
          >
            {PROFILE.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.48, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
          >
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:brightness-110 sm:px-6 sm:py-3"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.resumeUrl}
              tooltip="Drop resume PDF into /public/resume.pdf"
              onClick={(e) => {
                if (PROFILE.resumeUrl.startsWith('#')) {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="glass-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)] sm:px-6 sm:py-3"
            >
              <Download className="h-4 w-4 text-[var(--accent-violet)]" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.45, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-2.5"
          >
            {SOCIAL_LINKS.map((link) => {
              const Icon = SOCIAL_ICON_MAP[link.id];
              const isExternal = link.href.startsWith('http');
              return (
                <MagneticButton
                  key={link.id}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  ariaLabel={link.label}
                  tooltip={link.tooltip}
                  strength={0.28}
                  className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="font-mono-tech text-[11px]">{link.label}</span>
                </MagneticButton>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.62, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <EnvelopeHero
            slot={PHOTO_SLOTS.hero}
            startReveal={startReveal}
            onOpenLightbox={onOpenLightbox}
          />
        </motion.div>
      </div>
    </section>
  );
}
