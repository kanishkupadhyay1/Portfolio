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
    <section id="about" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-display text-[clamp(1.9rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]">
              About
            </h2>

            <p className="mt-5 text-[16.5px] leading-[1.7] text-[var(--text-secondary)]">
              I&apos;m a CS undergraduate focused on building fast full-stack software,
              retrieval-augmented AI workflows, and real-time computer vision. I value clean
              architecture, strong fundamentals, and tools that stay reliable under real load.
            </p>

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

          {/* Baked waist-up die-cut stickers tucked cleanly in postcard sleeves (ZERO drop-shadow / backdrop-blur!) */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="relative mx-auto flex h-[290px] w-full max-w-[320px] items-end justify-center sm:h-[310px] sm:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 h-[210px] -rotate-2 rounded-[1.8rem] bg-gradient-to-br from-[#F59E0B] via-[#FB923C] to-[#F43F5E] shadow-[0_20px_44px_-22px_rgba(245,158,11,0.45)] sm:h-[225px]"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-[14px] z-10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(standingSlot)}
                  data-cursor="magnifier"
                  data-cursor-label="INSPECT"
                  aria-label="Inspect standing waist-up portrait"
                  className="pointer-events-auto mx-auto flex w-full items-end justify-center focus-visible:outline-none"
                >
                  <img
                    src={standingSlot.src ?? ''}
                    alt={standingSlot.alt}
                    width={379}
                    height={522}
                    loading="lazy"
                    decoding="async"
                    className={`block max-h-[265px] w-auto max-w-[82%] select-none object-contain object-bottom sm:max-h-[285px] sm:max-w-[84%] ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:rotate-1'
                    }`}
                  />
                </button>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 bottom-0 z-20 flex h-[44px] items-center justify-between rounded-b-[1.8rem] border-t border-white/30 bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] px-5"
              >
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.12em] uppercase text-white/95">
                  Builder
                </span>
                <span className="h-2 w-2 rounded-full bg-white/80" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="relative mx-auto flex h-[290px] w-full max-w-[320px] items-end justify-center sm:h-[310px] sm:max-w-none sm:translate-y-6"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-3 bottom-0 h-[210px] rotate-2 rounded-[1.8rem] bg-gradient-to-br from-[#FB7185] via-[#EC4899] to-[#8B5CF6] shadow-[0_20px_44px_-22px_rgba(236,72,153,0.45)] sm:h-[225px]"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-[14px] z-10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(leaningSlot)}
                  data-cursor="magnifier"
                  data-cursor-label="INSPECT"
                  aria-label="Inspect candid waist-up portrait"
                  className="pointer-events-auto mx-auto flex w-full items-end justify-center focus-visible:outline-none"
                >
                  <img
                    src={leaningSlot.src ?? ''}
                    alt={leaningSlot.alt}
                    width={448}
                    height={314}
                    loading="lazy"
                    decoding="async"
                    className={`block max-h-[235px] w-auto max-w-[88%] select-none object-contain object-bottom sm:max-h-[250px] sm:max-w-[90%] ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:-rotate-1'
                    }`}
                  />
                </button>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 bottom-0 z-20 flex h-[44px] items-center justify-between rounded-b-[1.8rem] border-t border-white/30 bg-gradient-to-r from-[#E11D48] via-[#DB2777] to-[#7C3AED] px-5"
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
