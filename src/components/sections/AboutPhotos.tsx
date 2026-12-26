import { motion } from 'framer-motion';
import { PHOTO_SLOTS, PROFILE, type PhotoSlot } from '../../data/profile';
import { useCursorMode } from '../cursor/useCursorMode';

interface AboutPhotosProps {
  onOpenLightbox: (slot: PhotoSlot) => void;
}

const COURSEWORK_COLORS = [
  'border-[#F59E0B]/35 bg-[#F59E0B]/10 text-[#D97706] dark:text-[#FBBF24]',
  'border-[#FB7185]/35 bg-[#FB7185]/10 text-[#E11D48] dark:text-[#FDA4AF]',
  'border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[#7C3AED] dark:text-[#C4B5FD]',
  'border-[#10B981]/35 bg-[#10B981]/10 text-[#059669] dark:text-[#6EE7B7]',
  'border-[#0EA5E9]/35 bg-[#0EA5E9]/10 text-[#0284C7] dark:text-[#7DD3FC]',
  'border-[#EC4899]/35 bg-[#EC4899]/10 text-[#DB2777] dark:text-[#F9A8D4]',
];

export function AboutPhotos({ onOpenLightbox }: AboutPhotosProps) {
  const { prefersReducedMotion } = useCursorMode();
  const standingSlot = PHOTO_SLOTS.about;
  const leaningSlot = PHOTO_SLOTS.highlight;

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Concise narrative (zero duplicated metrics) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]">
              About
            </h2>

            <p className="mt-5 text-[16.5px] leading-[1.7] text-[var(--text-secondary)]">
              I&apos;m a CS undergraduate focused on building fast full-stack software,
              retrieval-augmented AI workflows, and real-time computer vision. I value clean
              architecture, strong fundamentals, and tools that stay reliable under real load.
            </p>

            {/* Color-coded coursework pills */}
            <div className="mt-8 flex flex-wrap gap-2">
              {PROFILE.coursework.map((course, idx) => (
                <span
                  key={course}
                  data-cursor-tooltip={`${course} · B.Tech CSE SRM KTR`}
                  className={`font-mono-tech rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                    COURSEWORK_COLORS[idx % COURSEWORK_COLORS.length]
                  }`}
                >
                  {course}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Waist-Up Postcard Sleeve Cutouts (Zero legs visible anywhere!) */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:col-span-7">
            {/* Slot 2: Standing waist-up tucked inside warm Amber/Coral postcard sleeve */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-[310px] items-end justify-center"
            >
              {/* Back colorful sleeve */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 h-[225px] -rotate-2 rounded-[1.8rem] bg-gradient-to-br from-[#F59E0B] via-[#FB923C] to-[#F43F5E] shadow-[0_24px_56px_-22px_rgba(245,158,11,0.5)]"
              />

              {/* Waist-up sticker clipped cleanly at pocket baseline */}
              <div className="pointer-events-none absolute inset-x-0 bottom-[14px] z-10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(standingSlot)}
                  data-cursor="magnifier"
                  data-cursor-label="INSPECT"
                  aria-label="Inspect standing waist-up portrait"
                  className="pointer-events-auto mx-auto flex w-full items-end justify-center focus-visible:outline-none"
                >
                  <motion.img
                    src={standingSlot.src ?? ''}
                    alt={standingSlot.alt}
                    whileHover={prefersReducedMotion ? undefined : { y: -6, rotate: 1.5 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                    className="diecut-sticker diecut-sticker-amber editorial-photo-natural block max-h-[285px] w-auto max-w-[84%] select-none object-contain object-bottom"
                  />
                </button>
              </div>

              {/* Crisp front sleeve lip masking bottom edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-20 mx-3 flex h-[44px] w-full items-center justify-between rounded-b-[1.8rem] border-t border-white/30 bg-gradient-to-r from-[#D97706]/95 via-[#EA580C]/92 to-[#E11D48]/95 px-5 backdrop-blur-md"
              >
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.12em] uppercase text-white/95">
                  Builder
                </span>
                <span className="h-2 w-2 rounded-full bg-white/80" />
              </div>
            </motion.div>

            {/* Slot 3: Leaning waist-up tucked inside Coral/Violet postcard sleeve */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-[310px] items-end justify-center sm:translate-y-6"
            >
              {/* Back colorful sleeve */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 h-[225px] rotate-2 rounded-[1.8rem] bg-gradient-to-br from-[#FB7185] via-[#EC4899] to-[#8B5CF6] shadow-[0_24px_56px_-22px_rgba(236,72,153,0.5)]"
              />

              {/* Waist-up sticker clipped cleanly at pocket baseline */}
              <div className="pointer-events-none absolute inset-x-0 bottom-[14px] z-10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(leaningSlot)}
                  data-cursor="magnifier"
                  data-cursor-label="INSPECT"
                  aria-label="Inspect candid waist-up portrait"
                  className="pointer-events-auto mx-auto flex w-full items-end justify-center focus-visible:outline-none"
                >
                  <motion.img
                    src={leaningSlot.src ?? ''}
                    alt={leaningSlot.alt}
                    whileHover={prefersReducedMotion ? undefined : { y: -6, rotate: -1.5 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 18 }}
                    className="diecut-sticker diecut-sticker-coral editorial-photo-natural block max-h-[250px] w-auto max-w-[90%] select-none object-contain object-bottom"
                  />
                </button>
              </div>

              {/* Crisp front sleeve lip masking bottom edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-20 mx-3 flex h-[44px] w-full items-center justify-between rounded-b-[1.8rem] border-t border-white/30 bg-gradient-to-r from-[#E11D48]/95 via-[#DB2777]/92 to-[#7C3AED]/95 px-5 backdrop-blur-md"
              >
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.12em] uppercase text-white/95">
                  Off-Grid
                </span>
                <span className="h-2 w-2 rounded-full bg-white/80" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
