import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import { EXPERIENCE_SPOTLIGHT } from '../../data/profile';
import { CrosshairFrame, type DetectionMode } from '../ui/CrosshairFrame';
import { MagneticButton } from '../cursor/MagneticButton';

export function ExperienceSpotlight() {
  const [mode, setMode] = useState<DetectionMode>('FIRE');
  const isFire = mode === 'FIRE';

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mb-8 text-[clamp(2.2rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Experience
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`glass-surface relative overflow-hidden rounded-3xl p-6 transition-all duration-500 sm:p-8 lg:p-10 ${
            isFire ? 'border-[#F97316]/30' : 'border-[#0EA5E9]/30'
          }`}
        >
          {/* Reactive FIRE / SMOKE mood glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full blur-[110px] transition-colors duration-700"
            style={{
              backgroundColor: isFire ? 'rgba(249, 115, 22, 0.22)' : 'rgba(14, 165, 233, 0.22)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full blur-[110px] transition-colors duration-700"
            style={{
              backgroundColor: isFire ? 'rgba(239, 68, 68, 0.16)' : 'rgba(99, 102, 241, 0.2)',
            }}
          />

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent to-transparent transition-all duration-500 ${
              isFire ? 'via-[#F97316]' : 'via-[#0EA5E9]'
            }`}
          />

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Concise, zero-duplication left copy */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span
                  className={`font-mono-tech inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium transition-colors duration-500 ${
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
                className={`font-heading mt-1.5 text-lg font-medium transition-colors duration-500 ${
                  isFire ? 'text-[#F97316]' : 'text-[#0EA5E9]'
                }`}
              >
                Edge AI Smoke &amp; Fire Detection
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5">
                <li className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500"
                    style={{ backgroundColor: isFire ? '#F97316' : '#0EA5E9' }}
                  />
                  <span>Built real-time on-device detection with YOLOv8 and a PyQt5 desktop UI.</span>
                </li>
                <li className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500"
                    style={{ backgroundColor: isFire ? '#EF4444' : '#6366F1' }}
                  />
                  <span>Optimized low-latency inference and documented findings in technical reports.</span>
                </li>
              </ul>

              {/* Max 3 clean tags */}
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
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 ${
                    isFire
                      ? 'border-[#F97316]/60 bg-gradient-to-r from-[#F97316] to-[#EF4444] shadow-[0_10px_28px_-10px_rgba(249,115,22,0.7)] hover:brightness-110'
                      : 'border-[#0EA5E9]/60 bg-gradient-to-r from-[#0EA5E9] to-[#6366F1] shadow-[0_10px_28px_-10px_rgba(14,165,233,0.7)] hover:brightness-110'
                  }`}
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>

            {/* Expressive stylized reactive visual panel */}
            <div className="lg:col-span-6">
              <CrosshairFrame mode={mode} onModeChange={setMode} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
