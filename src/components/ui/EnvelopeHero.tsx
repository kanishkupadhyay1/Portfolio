import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { PhotoSlot } from '../../data/profile';
import { useTheme } from '../theme/ThemeProvider';
import { useCursorMode } from '../cursor/useCursorMode';

interface EnvelopeHeroProps {
  slot: PhotoSlot;
  startReveal: boolean;
  onOpenLightbox: (slot: PhotoSlot) => void;
}

/**
 * Physically Accurate 3D Architectural Envelope Hero:
 * - z-10: Envelope back wall + luminous inner gradient liner + opened upward-pointing flap
 * - z-20: Rising baked waist-up sticker cutout (legs completely clipped below pocket line)
 * - z-30: Front V-fold pocket (bottom + left + right flaps remaining in front of lower torso)
 * - Zero floating tech pills, zero CSS drop-shadow(), zero backdrop-filter, zero blur()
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
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = wrapperRef.current;
      if (!el || !cutoutRef.current) return;
      const rect = el.getBoundingClientRect();
      const nx = (cx - rect.left) / rect.width - 0.5;
      const rot = (-nx * 3.5).toFixed(2);
      cutoutRef.current.style.transform = `translate3d(0, -10px, 0) rotate(${rot}deg)`;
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
  };

  const paperBase = isDark ? '#1B2034' : '#FFFDF9';
  const paperFoldLeft = isDark ? '#171C2E' : '#F3EDE4';
  const paperFoldRight = isDark ? '#161A2B' : '#EFE8DC';
  const paperFoldBottom = isDark ? '#1E243B' : '#FBF7F0';
  const paperBorder = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.10)';
  const flapOuterTop = isDark ? '#232942' : '#F7F2EA';

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex w-full max-w-[340px] items-end justify-center pt-32 pb-2 sm:max-w-[420px] sm:pt-44"
    >
      {/* Pure feathered radial-gradient studio halo (zero blur() cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px]"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 58%, rgba(124,58,237,0.22) 0%, rgba(6,182,212,0.12) 42%, transparent 72%)',
        }}
      />

      {/* Main 3D Envelope Stage */}
      <div
        className="relative h-[210px] w-full max-w-[306px] sm:h-[248px] sm:max-w-[376px]"
        style={{ perspective: '1100px' }}
      >
        {/* z-10 — Envelope Back Wall & Luminous Inner Liner */}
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

        {/* Hinged Triangular Top Flap (wide base fixed at y=0, rounded apex points UP when open!) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ rotateX: isOpen ? 180 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
          }
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            zIndex: flapBehind ? 11 : 35,
            willChange: flapSettled ? 'auto' : 'transform',
          }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[132px] sm:h-[156px]"
        >
          {/* Outer Flap Face (visible when CLOSED: wide base at hinge y=0, rounded tip DOWN at y=144) */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="absolute inset-0"
          >
            <svg viewBox="0 0 376 156" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="env-flap-outer" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={flapOuterTop} />
                  <stop offset="100%" stopColor={paperBase} />
                </linearGradient>
              </defs>
              <path
                d="M0 10 Q0 0 12 0 L364 0 Q376 0 376 10 L204 138 Q188 152 172 138 Z"
                fill="url(#env-flap-outer)"
                stroke={paperBorder}
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* Inner Flap Face (visible when OPEN: rotateX(180deg) maps bottom wide base -> hinge y=0 & rounded apex -> STRAIGHT UP!) */}
          <div
            style={{
              transform: 'rotateX(180deg)',
              backfaceVisibility: 'hidden',
            }}
            className="absolute inset-0"
          >
            <svg viewBox="0 0 376 156" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="env-flap-liner" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="52%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#F43F5E" />
                </linearGradient>
              </defs>
              {/* Outer paper rim backing */}
              <path
                d="M0 156 L0 146 L168 20 Q188 4 208 20 L376 146 L376 156 Z"
                fill={paperBase}
                stroke={paperBorder}
                strokeWidth="1.2"
              />
              {/* Vibrant inner gradient liner inset cleanly */}
              <path
                d="M8 156 L172 28 Q188 14 204 28 L368 156 Z"
                fill="url(#env-flap-liner)"
              />
              {/* Subtle fold crease shadow along hinge line (y=156 -> world y=0) */}
              <rect x="0" y="148" width="376" height="8" fill="rgba(0,0,0,0.22)" />
            </svg>
          </div>

          {/* Wax Seal centered on closed flap tip — fades smoothly as flap opens */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                key="wax-seal"
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.3 }}
                transition={{ duration: 0.24 }}
                className="absolute bottom-[-8px] left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-[#FDE68A] via-[#F59E0B] to-[#D97706] shadow-md"
              >
                <span className="font-display text-xs font-bold tracking-[-0.04em] text-[#1C1917]">
                  KU
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* z-20 — Rising Baked Waist-Up Sticker Cutout (centered, legs clipped strictly below pocket line) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-[10px] z-20 h-[350px] overflow-hidden sm:h-[420px]"
          style={{ borderRadius: '0 0 14px 14px' }}
        >
          <button
            ref={cutoutRef}
            type="button"
            onClick={() => isOpen && onOpenLightbox(slot)}
            data-cursor={isOpen ? 'magnifier' : undefined}
            data-cursor-label={isOpen ? 'INSPECT' : undefined}
            aria-label="Open Kanishk Upadhyay waist-up portrait in lightbox"
            style={{
              transform: isOpen ? 'translate3d(0, 0, 0)' : 'translate3d(0, 190px, 0)',
              opacity: isOpen ? 1 : 0,
              transition: prefersReducedMotion
                ? 'none'
                : 'transform 0.56s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease',
            }}
            className="pointer-events-auto absolute inset-x-0 bottom-[62px] mx-auto flex items-end justify-center focus-visible:outline-none sm:bottom-[78px]"
          >
            <img
              src={slot.src ?? ''}
              alt={slot.alt}
              width={449}
              height={385}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="block h-auto max-h-[228px] w-auto max-w-[86%] select-none object-contain object-bottom sm:max-h-[290px]"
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

          {/* Subtle KU foil stamp on lower-right corner */}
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

        {/* Tiny minimal replay button */}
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
