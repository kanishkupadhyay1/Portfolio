import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles, Cpu } from 'lucide-react';
import type { PhotoSlot } from '../../data/profile';
import { useTheme } from '../theme/ThemeProvider';
import { useCursorMode } from '../cursor/useCursorMode';

interface EnvelopeHeroProps {
  slot: PhotoSlot;
  startReveal: boolean;
  onOpenLightbox: (slot: PhotoSlot) => void;
}

/**
 * Interactive 3D Architectural Envelope Hero:
 * - z-10: Envelope back + luminous multi-hue gradient inner liner
 * - z-15 -> behind z-20 on open: Triangular 3D Top Flap (rotateX 0deg -> -172deg) + Wax Seal
 * - z-20: Rising waist-up sticker cutout strictly masked to pocket bottom/sides (zero legs!)
 * - z-30: Front V-Fold Pocket flaps (permanently in front) + miniature KU foil stamp + replay toggle
 * - Two subtle floating frosted glass micro-cards with opposing parallax & gentle breathing bob
 */
export function EnvelopeHero({ slot, startReveal, onOpenLightbox }: EnvelopeHeroProps) {
  const { theme } = useTheme();
  const { isEnhancedActive, prefersReducedMotion } = useCursorMode();
  const isDark = theme === 'dark';

  const [isOpen, setIsOpen] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [hovered, setHovered] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Opposing parallax for the 2 subtle floating frosted micro-cards
  const pX = useMotionValue(0);
  const pY = useMotionValue(0);
  const chipLeftX = useSpring(pX, { stiffness: 120, damping: 20 });
  const chipLeftY = useSpring(pY, { stiffness: 120, damping: 20 });
  const chipRightX = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const chipRightY = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  // Open automatically ~0.25s after preloader finishes (or immediately if reduced motion)
  useEffect(() => {
    if (!startReveal) return;
    if (prefersReducedMotion) {
      setIsOpen(true);
      setFlapBehind(true);
      return;
    }
    const t1 = window.setTimeout(() => setIsOpen(true), 260);
    const t2 = window.setTimeout(() => setFlapBehind(true), 640);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [startReveal, prefersReducedMotion]);

  const handleToggleReplay = () => {
    if (isOpen) {
      setIsOpen(false);
      window.setTimeout(() => setFlapBehind(false), 320);
      // Auto re-open smoothly after short pause so it feels like a playful replay
      window.setTimeout(() => {
        setIsOpen(true);
        window.setTimeout(() => setFlapBehind(true), 380);
      }, 950);
    } else {
      setIsOpen(true);
      window.setTimeout(() => setFlapBehind(true), 380);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapperRef.current || !isEnhancedActive || prefersReducedMotion) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pX.set(nx * -18);
    pY.set(ny * -14);
    chipRightX.set(nx * 20);
    chipRightY.set(ny * 16);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    pX.set(0);
    pY.set(0);
    chipRightX.set(0);
    chipRightY.set(0);
  };

  // Theme-responsive physical cardstock colors
  const paperBase = isDark ? '#1B2034' : '#FFFDF9';
  const paperFoldLeft = isDark ? '#171C2E' : '#F3EDE4';
  const paperFoldRight = isDark ? '#161A2B' : '#EFE8DC';
  const paperFoldBottom = isDark ? '#1E243B' : '#FBF7F0';
  const paperBorder = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.10)';
  const flapFront = isDark ? '#20263D' : '#F7F2EA';

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[400px] items-end justify-center pt-28 pb-2 sm:max-w-[430px] sm:pt-32"
    >
      {/* Ambient studio halo behind envelope */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-4 h-[280px] rounded-full bg-gradient-to-tr from-[#7C3AED]/30 via-[#06B6D4]/22 to-[#F43F5E]/22 blur-[60px]"
      />

      {/* Floating Frosted Micro-Card #1 (Top-left — opposing parallax + gentle bob) */}
      <motion.div
        style={{ x: chipLeftX, y: chipLeftY }}
        animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
        className="glass-surface pointer-events-none absolute top-14 -left-2 z-40 hidden items-center gap-2 rounded-full px-3.5 py-2 shadow-lg sm:flex lg:-left-8"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
        <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
          Gen AI · RAG
        </span>
      </motion.div>

      {/* Floating Frosted Micro-Card #2 (Lower-right — opposing parallax + gentle bob) */}
      <motion.div
        style={{ x: chipRightX, y: chipRightY }}
        animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
        className="glass-surface pointer-events-none absolute -right-1 bottom-12 z-40 hidden items-center gap-2 rounded-full px-3.5 py-2 shadow-lg sm:flex lg:-right-6"
      >
        <Cpu className="h-3.5 w-3.5 text-[#06B6D4]" />
        <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
          Edge AI · Full-Stack
        </span>
      </motion.div>

      {/* Main 3D Envelope Stage */}
      <div
        className="relative w-full max-w-[356px] sm:max-w-[376px]"
        style={{ perspective: '1100px', height: '248px' }}
      >
        {/* z-10 — Envelope Back & Luminous Colored Inner Liner */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 overflow-hidden rounded-2xl border shadow-[0_32px_70px_-24px_rgba(0,0,0,0.55)]"
          style={{
            backgroundColor: paperBase,
            borderColor: paperBorder,
          }}
        >
          {/* Vibrant gradient paper liner visible inside once opened */}
          <div className="absolute inset-[3px] rounded-[13px] bg-gradient-to-br from-[#7C3AED] via-[#06B6D4] to-[#F43F5E] opacity-95" />
          <div
            className="absolute inset-[3px] rounded-[13px] opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />
          {/* Subtle inner bottom vignette for depth */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/35 to-transparent" />
        </div>

        {/* Animated Triangular Top Flap (flips back in 3D behind z-20 cutout) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ rotateX: isOpen ? -172 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.78, ease: [0.22, 1, 0.36, 1] }
          }
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            zIndex: flapBehind ? 12 : 35,
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[156px]"
        >
          {/* Outer Flap Face (visible when closed) */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background: `linear-gradient(180deg, ${flapFront} 0%, ${paperBase} 100%)`,
              filter: `drop-shadow(0 6px 14px rgba(0,0,0,${isDark ? '0.45' : '0.14'}))`,
            }}
            className="absolute inset-0"
          >
            {/* Subtle crease sheen along top edge */}
            <div className="h-[1.5px] w-full bg-white/30" />
          </div>

          {/* Inner Flap Face (vibrant gradient liner revealed as it opens) */}
          <div
            style={{
              transform: 'rotateX(180deg)',
              backfaceVisibility: 'hidden',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background:
                'linear-gradient(135deg, #6D28D9 0%, #0891B2 55%, #E11D48 100%)',
            }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/25" />
          </div>

          {/* Wax Seal embossed on closed flap tip — smoothly pops/fades on open */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                key="wax-seal"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.35 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-[-18px] left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#D97706] shadow-[0_8px_22px_rgba(245,158,11,0.5)]"
              >
                <span className="font-display text-xs font-bold tracking-[-0.04em] text-[#1C1917]">
                  KU
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* z-20 — Rising Waist-Up Sticker Cutout strictly clipped inside pocket bounds */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[10px] z-20 overflow-hidden"
          style={{ height: '380px', borderRadius: '0 0 14px 14px' }}
        >
          <motion.button
            type="button"
            onClick={() => isOpen && onOpenLightbox(slot)}
            data-cursor={isOpen ? 'magnifier' : undefined}
            data-cursor-label={isOpen ? 'INSPECT' : undefined}
            aria-label="Open Kanishk Upadhyay waist-up portrait in lightbox"
            initial={false}
            animate={
              isOpen
                ? {
                    y: hovered && !prefersReducedMotion ? -10 : 0,
                    rotate: hovered && !prefersReducedMotion ? -1.8 : 0,
                    opacity: 1,
                  }
                : { y: 185, rotate: 0, opacity: 0 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : {
                    y: { type: 'spring', stiffness: 160, damping: 24, mass: 0.9 },
                    rotate: { type: 'spring', stiffness: 200, damping: 22 },
                    opacity: { duration: 0.35 },
                  }
            }
            className="pointer-events-auto absolute inset-x-0 bottom-[74px] mx-auto flex items-end justify-center focus-visible:outline-none"
          >
            <img
              src={slot.src ?? ''}
              alt={slot.alt}
              className="diecut-sticker diecut-sticker-violet editorial-photo-natural block h-auto max-h-[285px] w-auto max-w-[86%] select-none object-contain object-bottom sm:max-h-[305px]"
            />
          </motion.button>
        </div>

        {/* z-30 — Envelope Front V-Fold Pocket (permanently visible, tucks torso inside) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl border"
          style={{ borderColor: paperBorder }}
        >
          {/* Left folded flap */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 0, 52% 58%, 0 100%)',
              backgroundColor: paperFoldLeft,
              boxShadow: 'inset -1px 0 0 rgba(255,255,255,0.06)',
            }}
          />
          {/* Right folded flap */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(100% 0, 48% 58%, 100% 100%)',
              backgroundColor: paperFoldRight,
            }}
          />
          {/* Bottom V-fold flap */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
              background: `linear-gradient(180deg, ${paperFoldBottom} 0%, ${paperBase} 100%)`,
              filter: `drop-shadow(0 -6px 14px rgba(0,0,0,${isDark ? '0.45' : '0.10'}))`,
            }}
          />

          {/* Subtle fold-seam hairline V accent */}
          <svg
            viewBox="0 0 360 248"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <path
              d="M0 248 L180 104 L360 248"
              fill="none"
              stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.08)'}
              strokeWidth="1.2"
            />
          </svg>

          {/* Miniature embossed KU foil stamp on lower-right corner */}
          <div
            className={`absolute right-4 bottom-3.5 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-500 ${
              isOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
            } ${
              isDark
                ? 'border-[#FBBF24]/45 bg-gradient-to-br from-[#FDE68A]/25 to-[#7C3AED]/25'
                : 'border-[#D97706]/45 bg-gradient-to-br from-[#FEF3C7] to-[#EDE9FE]'
            }`}
          >
            <span className="font-display text-[10px] font-bold tracking-[-0.03em] text-[var(--text-primary)]">
              KU
            </span>
          </div>
        </div>

        {/* Tiny minimal replay button on bottom-left pocket corner */}
        <button
          type="button"
          onClick={handleToggleReplay}
          data-cursor="pill"
          aria-label="Replay envelope reveal animation"
          title="Replay envelope"
          className="absolute bottom-3 left-3 z-40 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/80 text-[var(--text-muted)] opacity-60 backdrop-blur-md transition-all hover:border-[var(--accent-violet)] hover:text-[var(--text-primary)] hover:opacity-100"
        >
          <RotateCcw className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
