import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
 * High-Performance 3D Architectural Envelope Hero:
 * - Zero CSS filter: drop-shadow() (white paper rim + shadow baked straight into WebP!)
 * - Zero blur-[60px] ambient divs (replaced with pure radial-gradient!)
 * - Zero backdrop-filter on floating Hero micro-cards
 * - Single throttled RAF updates parallax & tilt via direct DOM transforms (zero React re-renders!)
 * - Clears will-change once opening flap settles
 */
export function EnvelopeHero({ slot, startReveal, onOpenLightbox }: EnvelopeHeroProps) {
  const { theme } = useTheme();
  const { isEnhancedActive, prefersReducedMotion } = useCursorMode();
  const isDark = theme === 'dark';

  const [isOpen, setIsOpen] = useState(false);
  const [flapBehind, setFlapBehind] = useState(false);
  const [flapSettled, setFlapSettled] = useState(false);

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const cutoutRef = useRef<HTMLButtonElement | null>(null);
  const chipLeftRef = useRef<HTMLDivElement | null>(null);
  const chipRightRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!startReveal) return;
    if (prefersReducedMotion) {
      setIsOpen(true);
      setFlapBehind(true);
      setFlapSettled(true);
      return;
    }
    const t1 = window.setTimeout(() => setIsOpen(true), 240);
    const t2 = window.setTimeout(() => setFlapBehind(true), 600);
    const t3 = window.setTimeout(() => setFlapSettled(true), 1060);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [startReveal, prefersReducedMotion]);

  const handleToggleReplay = () => {
    setFlapSettled(false);
    if (isOpen) {
      setIsOpen(false);
      window.setTimeout(() => setFlapBehind(false), 300);
      window.setTimeout(() => {
        setIsOpen(true);
        window.setTimeout(() => setFlapBehind(true), 360);
        window.setTimeout(() => setFlapSettled(true), 820);
      }, 900);
    } else {
      setIsOpen(true);
      window.setTimeout(() => setFlapBehind(true), 360);
      window.setTimeout(() => setFlapSettled(true), 820);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEnhancedActive || prefersReducedMotion || !isOpen) return;
    const cx = e.clientX;
    const cy = e.clientY;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (cx - rect.left) / rect.width - 0.5;
      const ny = (cy - rect.top) / rect.height - 0.5;

      if (cutoutRef.current) {
        const rot = (-nx * 3.5).toFixed(2);
        cutoutRef.current.style.transform = `translate3d(0, -10px, 0) rotate(${rot}deg)`;
      }
      if (chipLeftRef.current) {
        chipLeftRef.current.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0)`;
      }
      if (chipRightRef.current) {
        chipRightRef.current.style.transform = `translate3d(${(nx * 16).toFixed(1)}px, ${(ny * 12).toFixed(1)}px, 0)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cutoutRef.current && isOpen) {
      cutoutRef.current.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
    }
    if (chipLeftRef.current) chipLeftRef.current.style.transform = 'translate3d(0, 0, 0)';
    if (chipRightRef.current) chipRightRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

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
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[400px] items-end justify-center pt-28 pb-2 sm:max-w-[430px] sm:pt-32"
    >
      {/* Pure feathered radial-gradient studio halo (ZERO filter: blur() cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 50% 60%, rgba(124,58,237,0.22) 0%, rgba(6,182,212,0.12) 42%, transparent 72%)',
        }}
      />

      {/* Floating Frosted Micro-Card #1 (Pure opaque surface + CSS breathing bob paused off-screen) */}
      <div
        ref={chipLeftRef}
        className="pointer-events-none absolute top-14 -left-2 z-40 hidden transition-transform duration-300 ease-out sm:block lg:-left-8"
      >
        <div className="glass-surface animate-chip-bob-a flex items-center gap-2 rounded-full px-3.5 py-2">
          <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
            Gen AI · RAG
          </span>
        </div>
      </div>

      {/* Floating Frosted Micro-Card #2 */}
      <div
        ref={chipRightRef}
        className="pointer-events-none absolute -right-1 bottom-12 z-40 hidden transition-transform duration-300 ease-out sm:block lg:-right-6"
      >
        <div className="glass-surface animate-chip-bob-b flex items-center gap-2 rounded-full px-3.5 py-2">
          <Cpu className="h-3.5 w-3.5 text-[#06B6D4]" />
          <span className="font-mono-tech text-[11px] font-medium text-[var(--text-primary)]">
            Edge AI · Full-Stack
          </span>
        </div>
      </div>

      {/* Main 3D Envelope Stage */}
      <div
        className="relative w-full max-w-[356px] sm:max-w-[376px]"
        style={{ perspective: '1100px', height: '248px' }}
      >
        {/* z-10 — Envelope Back & Luminous Colored Inner Liner */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 overflow-hidden rounded-2xl border shadow-[0_26px_54px_-22px_rgba(0,0,0,0.48)]"
          style={{ backgroundColor: paperBase, borderColor: paperBorder }}
        >
          <div className="absolute inset-[3px] rounded-[13px] bg-gradient-to-br from-[#7C3AED] via-[#06B6D4] to-[#F43F5E]" />
          <div
            className="absolute inset-[3px] rounded-[13px] opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/32 to-transparent" />
        </div>

        {/* Triangular 3D Top Flap (clears will-change once settled) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ rotateX: isOpen ? -172 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.74, ease: [0.22, 1, 0.36, 1] }
          }
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            zIndex: flapBehind ? 12 : 35,
            willChange: flapSettled ? 'auto' : 'transform',
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[156px]"
        >
          <div
            style={{
              backfaceVisibility: 'hidden',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background: `linear-gradient(180deg, ${flapFront} 0%, ${paperBase} 100%)`,
            }}
            className="absolute inset-0"
          >
            <div className="h-[1.5px] w-full bg-white/30" />
          </div>

          <div
            style={{
              transform: 'rotateX(180deg)',
              backfaceVisibility: 'hidden',
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background: 'linear-gradient(135deg, #6D28D9 0%, #0891B2 55%, #E11D48 100%)',
            }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/18 via-transparent to-black/22" />
          </div>

          <AnimatePresence>
            {!isOpen && (
              <motion.div
                key="wax-seal"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.3 }}
                transition={{ duration: 0.25 }}
                className="absolute bottom-[-18px] left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#D97706] shadow-md"
              >
                <span className="font-display text-xs font-bold tracking-[-0.04em] text-[#1C1917]">
                  KU
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* z-20 — Rising Baked Waist-Up Sticker Cutout (ZERO CSS drop-shadow!) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[10px] z-20 overflow-hidden"
          style={{ height: '390px', borderRadius: '0 0 14px 14px' }}
        >
          <button
            ref={cutoutRef}
            type="button"
            onClick={() => isOpen && onOpenLightbox(slot)}
            data-cursor={isOpen ? 'magnifier' : undefined}
            data-cursor-label={isOpen ? 'INSPECT' : undefined}
            aria-label="Open Kanishk Upadhyay waist-up portrait in lightbox"
            style={{
              transform: isOpen ? 'translate3d(0, 0, 0)' : 'translate3d(0, 185px, 0)',
              opacity: isOpen ? 1 : 0,
              transition: prefersReducedMotion
                ? 'none'
                : 'transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease',
            }}
            className="pointer-events-auto absolute inset-x-0 bottom-[74px] mx-auto flex items-end justify-center focus-visible:outline-none"
          >
            <img
              src={slot.src ?? ''}
              alt={slot.alt}
              width={449}
              height={385}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="block h-auto max-h-[295px] w-auto max-w-[90%] select-none object-contain object-bottom sm:max-h-[315px]"
            />
          </button>
        </div>

        {/* z-30 — Permanent Front V-Fold Pocket */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl border"
          style={{ borderColor: paperBorder }}
        >
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 0, 52% 58%, 0 100%)',
              backgroundColor: paperFoldLeft,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(100% 0, 48% 58%, 100% 100%)',
              backgroundColor: paperFoldRight,
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 100%, 50% 42%, 100% 100%)',
              background: `linear-gradient(180deg, ${paperFoldBottom} 0%, ${paperBase} 100%)`,
            }}
          />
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

          <div
            className={`absolute right-4 bottom-3.5 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
              isOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
            } ${
              isDark
                ? 'border-[#FBBF24]/45 bg-gradient-to-br from-[#FDE68A]/22 to-[#7C3AED]/22'
                : 'border-[#D97706]/45 bg-gradient-to-br from-[#FEF3C7] to-[#EDE9FE]'
            }`}
          >
            <span className="font-display text-[10px] font-bold tracking-[-0.03em] text-[var(--text-primary)]">
              KU
            </span>
          </div>
        </div>

        {/* Tiny minimal replay button (no backdrop-filter) */}
        <button
          type="button"
          onClick={handleToggleReplay}
          data-cursor="pill"
          aria-label="Replay envelope reveal animation"
          title="Replay envelope"
          className="absolute bottom-3 left-3 z-40 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] text-[var(--text-muted)] opacity-70 transition-colors hover:border-[var(--accent-violet)] hover:text-[var(--text-primary)] hover:opacity-100"
        >
          <RotateCcw className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
