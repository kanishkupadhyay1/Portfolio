import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Code2, Mail } from 'lucide-react';
import { PHOTO_SLOTS, PROFILE, SOCIAL_LINKS, type PhotoSlot } from '../../data/profile';
import { CompassFieldCanvas } from '../canvas/CompassFieldCanvas';
import { MagneticButton } from '../cursor/MagneticButton';
import { useCursorMode } from '../cursor/useCursorMode';
import { EnvelopeHero } from '../ui/EnvelopeHero';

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

export function Hero({ onOpenLightbox, startReveal }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { isEnhancedActive, prefersReducedMotion } = useCursorMode();

  const spotX = useMotionValue(500);
  const spotY = useMotionValue(280);
  const smoothSpotX = useSpring(spotX, { stiffness: 120, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 120, damping: 24 });
  const spotBg = useTransform(
    [smoothSpotX, smoothSpotY],
    ([x, y]) =>
      `radial-gradient(560px circle at ${x}px ${y}px, rgba(124, 58, 237, 0.11), rgba(6, 182, 212, 0.07) 40%, transparent 72%)`
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const envelopeParallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const handleHeroPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || !isEnhancedActive || prefersReducedMotion) return;
    const rect = sectionRef.current.getBoundingClientRect();
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleHeroPointerMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div aria-hidden="true" className="hero-subtle-grid pointer-events-none absolute inset-0" />
      <CompassFieldCanvas />

      {isEnhancedActive && !prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotBg }}
          className="pointer-events-none absolute inset-0 z-[1]"
        />
      )}

      {/* Clean Split Editorial Grid — Hero breathes with no duplicate bottom stat bar */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Typography Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface mb-6 inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5"
          >
            <span className="animate-mint-pulse h-2 w-2 rounded-full bg-[#10B981]" />
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.04em] text-[var(--text-secondary)]">
              {PROFILE.eyebrow}
            </span>
          </motion.div>

          {/* Giant Display Name with Invert Circle hover strictly here */}
          <div data-cursor="invert" className="inline-block select-none">
            <h1 className="font-display text-[clamp(3rem,7.5vw,6.4rem)] font-bold leading-[0.94] tracking-[-0.035em] text-[var(--text-primary)]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '108%' }}
                  animate={startReveal ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {PROFILE.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#F43F5E] bg-clip-text text-transparent"
                  initial={{ y: '108%' }}
                  animate={startReveal ? { y: '0%' } : { y: '108%' }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  {PROFILE.lastName}
                </motion.span>
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
          >
            {PROFILE.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#06B6D4] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(124,58,237,0.65)] transition-transform hover:brightness-110"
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
              className="glass-surface inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)]"
            >
              <Download className="h-4 w-4 text-[var(--accent-violet)]" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-2.5"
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
                  strength={0.34}
                  className="glass-surface inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="font-mono-tech text-[11px]">{link.label}</span>
                </MagneticButton>
              );
            })}
          </motion.div>
        </div>

        {/* Right 3D Envelope Reveal Stage */}
        <motion.div
          style={{ y: prefersReducedMotion ? 0 : envelopeParallaxY }}
          initial={{ opacity: 0, y: 26 }}
          animate={startReveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.72, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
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
