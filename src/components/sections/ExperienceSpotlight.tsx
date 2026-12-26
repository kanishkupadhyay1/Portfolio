import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import { EXPERIENCE_SPOTLIGHT } from '../../data/profile';
import { CrosshairFrame, type DetectionMode } from '../ui/CrosshairFrame';
import { MagneticButton } from '../cursor/MagneticButton';
import { useInViewPause } from '../../hooks/useInViewPause';

export function ExperienceSpotlight() {
  const [mode, setMode] = useState<DetectionMode>('FIRE');
  const { ref: sectionRef } = useInViewPause<HTMLElement>('100px 0px');
  const isFire = mode === 'FIRE';

  return (
    <section id="experience" ref={sectionRef} className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="font-display mb-6 text-[clamp(1.9rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)] sm:mb-8"
        >
          Experience
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48 }}
          className={`glass-surface relative overflow-hidden rounded-3xl p-5 transition-colors duration-300 sm:p-8 lg:p-10 ${
            isFire ? 'border-[#F97316]/30' : 'border-[#0EA5E9]/30'
          }`}
        >
          {/* Pure feathered radial-gradient mood lighting (ZERO filter: blur()!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: isFire
                ? 'radial-gradient(520px circle at 88% 12%, rgba(249,115,22,0.18), transparent 62%), radial-gradient(460px circle at 12% 92%, rgba(239,68,68,0.12), transparent 62%)'
                : 'radial-gradient(520px circle at 88% 12%, rgba(14,165,233,0.18), transparent 62%), radial-gradient(460px circle at 12% 92%, rgba(99,102,241,0.14), transparent 62%)',
            }}
          />

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent to-transparent transition-colors duration-300 ${
              isFire ? 'via-[#F97316]' : 'via-[#0EA5E9]'
            }`}
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`font-mono-tech inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium transition-colors duration-300 ${
                    isFire
                      ? 'border-[#F97316]/35 bg-[#F97316]/12 text-[#F97316]'
                      : 'border-[#0EA5E9]/35 bg-[#0EA5E9]/12 text-[#0EA5E9]'
                  }`}
                >
                  {EXPERIENCE_SPOTLIGHT.role}
                </span>
                <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                  Jun–Jul 2026 · Indore
                </span>
              </div>

              <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                IIT Indore
              </h3>
              <p
                className={`font-heading mt-1.5 text-lg font-medium transition-colors duration-300 ${
                  isFire ? 'text-[#F97316]' : 'text-[#0EA5E9]'
                }`}
              >
                Edge AI Smoke &amp; Fire Detection
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5">
                <li className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: isFire ? '#F97316' : '#0EA5E9' }}
                  />
                  <span>Built real-time on-device detection with YOLOv8 and a PyQt5 desktop UI.</span>
                </li>
                <li className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: isFire ? '#EF4444' : '#6366F1' }}
                  />
                  <span>Optimized low-latency inference and documented findings in technical reports.</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {['YOLOv8', 'PyQt5', 'Python'].map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-tech rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <MagneticButton
                  href={EXPERIENCE_SPOTLIGHT.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:brightness-110 ${
                    isFire
                      ? 'border-[#F97316]/60 bg-gradient-to-r from-[#F97316] to-[#EF4444]'
                      : 'border-[#0EA5E9]/60 bg-gradient-to-r from-[#0EA5E9] to-[#6366F1]'
                  }`}
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CrosshairFrame mode={mode} onModeChange={setMode} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
