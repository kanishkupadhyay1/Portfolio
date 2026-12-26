import { motion } from 'framer-motion';
import { ArrowUpRight, Trophy, Code2, Zap, GraduationCap } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/profile';
import { ARCHIVE_REPOS } from '../../data/projects';
import { GridBulgeCanvas } from '../canvas/GridBulgeCanvas';

interface ArchiveAndAchievementsProps {
  selectedSkills: string[];
}

const ACHIEVEMENT_STYLE = {
  cgpa: {
    icon: GraduationCap,
    glow: 'radial-gradient(220px circle at 92% 8%, rgba(14,165,233,0.2), transparent 65%)',
    iconBg: 'bg-gradient-to-br from-[#0EA5E9] to-[#6366F1] text-white',
    border: 'hover:border-[#0EA5E9]/50',
  },
  leetcode: {
    icon: Code2,
    glow: 'radial-gradient(220px circle at 92% 8%, rgba(245,158,11,0.22), transparent 65%)',
    iconBg: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white',
    border: 'hover:border-[#F59E0B]/50',
  },
  sih: {
    icon: Zap,
    glow: 'radial-gradient(220px circle at 92% 8%, rgba(139,92,246,0.22), transparent 65%)',
    iconBg: 'bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] text-white',
    border: 'hover:border-[#8B5CF6]/50',
  },
  techknow: {
    icon: Trophy,
    glow: 'radial-gradient(220px circle at 92% 8%, rgba(16,185,129,0.22), transparent 65%)',
    iconBg: 'bg-gradient-to-br from-[#10B981] to-[#F59E0B] text-white',
    border: 'hover:border-[#10B981]/50',
  },
};

export function ArchiveAndAchievements({ selectedSkills }: ArchiveAndAchievementsProps) {
  const hasSkillFilter = selectedSkills.length > 0;

  return (
    <section id="archive" className="relative overflow-hidden py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mb-6 text-[clamp(1.9rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)] sm:mb-8"
        >
          More Work
        </motion.h2>

        <div className="glass-surface relative overflow-hidden rounded-3xl">
          <GridBulgeCanvas />

          <div className="relative z-10 divide-y divide-[var(--border-hairline)]">
            {ARCHIVE_REPOS.map((repo, idx) => {
              const matches =
                !hasSkillFilter ||
                selectedSkills.some((skill) =>
                  repo.filterSkills.some((rs) => rs.toLowerCase() === skill.toLowerCase())
                );

              return (
                <motion.a
                  key={repo.id}
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-label="SOURCE ↗"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className={`group flex items-start justify-between gap-3 px-4 py-4 transition-all duration-300 hover:bg-[var(--bg-chip)] sm:px-6 sm:py-5 md:grid md:grid-cols-12 md:items-center md:gap-4 ${
                    matches ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1 md:contents">
                    <p className="font-heading break-words text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-violet)] sm:text-base md:col-span-5">
                      {repo.name}
                    </p>

                    <p className="text-[13px] text-[var(--text-muted)] transition-colors group-hover:text-[var(--text-secondary)] sm:text-sm md:col-span-6">
                      {repo.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center md:col-span-1 md:justify-end">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] text-[var(--text-muted)] transition-all duration-300 group-hover:border-[var(--accent-violet)] group-hover:bg-[var(--accent-violet)] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Single home for all key highlights & metrics (4 balanced cards) */}
        <div id="achievements" className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item, idx) => {
            const style =
              ACHIEVEMENT_STYLE[item.id as keyof typeof ACHIEVEMENT_STYLE] ||
              ACHIEVEMENT_STYLE.techknow;
            const Icon = style.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className={`glass-surface relative overflow-hidden rounded-2xl p-6 transition-all duration-300 ${style.border}`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: style.glow }}
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl shadow-md ${style.iconBg}`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      {item.href && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-mono-tech text-[11px] font-medium"
                        >
                          {item.linkLabel || 'Profile'}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    <p className="font-mono-tech text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {item.metric}
                    </p>
                    <h3 className="font-heading mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[13px] leading-snug text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
