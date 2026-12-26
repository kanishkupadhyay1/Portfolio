import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import {
  ALL_PROJECT_CATEGORIES,
  FEATURED_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/projects';
import { TiltCard } from '../ui/TiltCard';
import { ProjectArt } from '../ui/ProjectArt';

interface FeaturedProjectsProps {
  selectedSkills: string[];
  onClearSkills: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CARD_RING_ACCENT = {
  violet: 'hover:border-[#8B5CF6]/55',
  mint: 'hover:border-[#10B981]/55',
  azure: 'hover:border-[#0EA5E9]/55',
  amber: 'hover:border-[#F59E0B]/55',
  coral: 'hover:border-[#F97316]/55',
};

export function FeaturedProjects({
  selectedSkills,
  onClearSkills,
  onSelectProject,
}: FeaturedProjectsProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');

  const filteredByCategory =
    category === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === category);

  const hasSkillFilter = selectedSkills.length > 0;

  const doesMatchSkills = (project: ProjectItem) => {
    if (!hasSkillFilter) return true;
    return selectedSkills.some((skill) =>
      project.filterSkills.some((ps) => ps.toLowerCase() === skill.toLowerCase())
    );
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Clean bold heading + compact category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]">
            Projects
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {ALL_PROJECT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  data-cursor="pill"
                  onClick={() => setCategory(cat)}
                  className={`font-mono-tech relative rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-[0.04em] transition-all ${
                    active
                      ? 'border-transparent bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] text-white shadow-[0_8px_20px_-8px_rgba(124,58,237,0.65)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active skill filter indicator */}
        <AnimatePresence>
          {hasSkillFilter && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent-violet)]/35 bg-[var(--accent-violet)]/10 px-4 py-2.5"
            >
              <div className="font-mono-tech flex flex-wrap items-center gap-2 text-xs text-[var(--text-primary)]">
                <span className="text-[var(--text-muted)]">Stack filter:</span>
                {selectedSkills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-[var(--accent-violet)]/40 bg-[var(--bg-surface-solid)] px-2.5 py-0.5 text-[11px]"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <button
                type="button"
                data-cursor="pill"
                onClick={onClearSkills}
                className="font-mono-tech inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] px-3 py-1 text-[11px] text-[var(--text-primary)]"
              >
                <X className="h-3 w-3" />
                Reset
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Visual-First 3D Bento Grid (~75% bespoke 3D art + ~25% ultra-clean title bar) */}
        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredByCategory.map((project, idx) => {
              const matches = doesMatchSkills(project);
              const isHeroCard = Boolean(project.featuredSpan) && category === 'All';

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.05, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`${isHeroCard ? 'md:col-span-2 lg:col-span-2' : ''} ${
                    !matches ? 'opacity-30 grayscale-[0.55]' : 'opacity-100'
                  } transition-opacity duration-300`}
                >
                  <TiltCard
                    cursorLabel="VIEW"
                    onClick={() => onSelectProject(project)}
                    ariaLabel={`Open details for ${project.title}`}
                    className={`glass-surface group flex h-full flex-col ${CARD_RING_ACCENT[project.accent]} ${
                      matches && hasSkillFilter
                        ? 'ring-2 ring-[var(--accent-violet)]/50'
                        : ''
                    }`}
                  >
                    {(depth) => (
                      <div className="flex h-full flex-col">
                        {/* ~75% Bespoke Multi-Layer 3D Art Stage */}
                        <div
                          className={`relative w-full overflow-hidden ${
                            isHeroCard ? 'h-64 sm:h-72' : 'h-56 sm:h-60'
                          }`}
                        >
                          {project.previewImage ? (
                            <img
                              src={project.previewImage}
                              alt={`${project.title} preview`}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <ProjectArt
                              projectId={project.id}
                              depthX={depth.x}
                              depthY={depth.y}
                            />
                          )}

                          {/* Subtle live dot if deployed */}
                          {project.liveUrl && (
                            <span
                              title="Live deployment available"
                              className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md"
                            >
                              <span className="animate-mint-pulse h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                              <span className="font-mono-tech">Live</span>
                            </span>
                          )}
                        </div>

                        {/* ~25% Ultra-Clean Title Bar (Title + 4–8 word hook + corner arrow) */}
                        <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/90 px-5 py-4 backdrop-blur-sm">
                          <div className="min-w-0">
                            <h3 className="font-display truncate text-lg font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-xl">
                              {project.title}
                            </h3>
                            <p className="mt-0.5 truncate text-[13px] text-[var(--text-muted)]">
                              {project.hook}
                            </p>
                          </div>

                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)] transition-all duration-300 group-hover:border-[var(--accent-violet)] group-hover:bg-[var(--accent-violet)] group-hover:text-white">
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    )}
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
