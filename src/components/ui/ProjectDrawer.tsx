import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Layers, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const ACCENT_MAP = {
  violet: {
    pill: 'border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#8B5CF6]',
    dot: 'bg-[#8B5CF6]',
    border: 'from-[#8B5CF6]',
  },
  mint: {
    pill: 'border-[#10B981]/35 bg-[#10B981]/12 text-[#10B981]',
    dot: 'bg-[#10B981]',
    border: 'from-[#10B981]',
  },
  azure: {
    pill: 'border-[#0EA5E9]/35 bg-[#0EA5E9]/12 text-[#0EA5E9]',
    dot: 'bg-[#0EA5E9]',
    border: 'from-[#0EA5E9]',
  },
  amber: {
    pill: 'border-[#F59E0B]/35 bg-[#F59E0B]/12 text-[#F59E0B]',
    dot: 'bg-[#F59E0B]',
    border: 'from-[#F59E0B]',
  },
  coral: {
    pill: 'border-[#F97316]/35 bg-[#F97316]/12 text-[#F97316]',
    dot: 'bg-[#F97316]',
    border: 'from-[#F97316]',
  },
};

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  const accent = project ? ACCENT_MAP[project.accent] : ACCENT_MAP.violet;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[105] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-md"
          />

          <motion.aside
            ref={drawerRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{
              backgroundColor: 'var(--bg-surface-solid)',
              borderColor: 'var(--border-hairline)',
            }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-hidden border-l shadow-[-24px_0_80px_rgba(0,0,0,0.45)]"
          >
            <div
              aria-hidden="true"
              className={`h-[3px] w-full bg-gradient-to-r ${accent.border} via-[#22D3EE] to-transparent`}
            />

            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] p-6 sm:p-7">
              <div>
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.06em] ${accent.pill}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                    {project.category}
                  </span>
                  {project.date && (
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {project.date}
                    </span>
                  )}
                </div>
                <h3
                  id="case-study-drawer-title"
                  className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{project.subtitle}</p>
                )}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto p-6 sm:p-7">
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-chip)] p-4 sm:p-5">
                <div className="mb-2 flex items-center gap-2 text-[var(--text-primary)]">
                  <AlertCircle className="h-4 w-4 text-[var(--accent-violet)]" />
                  <h4 className="font-mono-tech text-xs font-semibold tracking-[0.1em] uppercase">
                    Problem
                  </h4>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">{project.problem}</p>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2 text-[var(--text-primary)]">
                  <Layers className="h-4 w-4 text-[var(--accent-cyan)]" />
                  <h4 className="font-mono-tech text-xs font-semibold tracking-[0.1em] uppercase">
                    Architecture
                  </h4>
                </div>
                <ul className="space-y-3">
                  {project.architecture.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono-tech mb-3 text-xs font-semibold tracking-[0.1em] uppercase text-[var(--text-muted)]">
                  Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] px-3 py-1 text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] p-5 sm:px-7">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="snap"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-chip)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)]"
              >
                <Github className="h-4 w-4" />
                View Source
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="snap"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
