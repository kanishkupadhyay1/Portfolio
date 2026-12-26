import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MousePointerSquareDashed, RotateCcw } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/profile';
import { ARCHIVE_REPOS, FEATURED_PROJECTS } from '../../data/projects';

interface StackExplorerProps {
  selectedSkills: string[];
  onChangeSkills: (skills: string[]) => void;
}

interface DragRect {
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

// Distinct colorful domain palettes
const DOMAIN_PALETTE: Record<string, { bar: string; active: string; idle: string; count: string }> = {
  Languages: {
    bar: 'from-[#F59E0B] to-[#EA580C]',
    active: 'border-[#F59E0B] bg-gradient-to-r from-[#F59E0B] to-[#EA580C] text-white shadow-[0_6px_18px_-6px_rgba(245,158,11,0.65)]',
    idle: 'border-[#F59E0B]/25 bg-[#F59E0B]/[0.07] text-[var(--text-primary)] hover:border-[#F59E0B]/60',
    count: 'text-[#D97706] dark:text-[#FBBF24]',
  },
  'AI / ML & Gen AI': {
    bar: 'from-[#8B5CF6] to-[#EC4899]',
    active: 'border-[#8B5CF6] bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white shadow-[0_6px_18px_-6px_rgba(139,92,246,0.65)]',
    idle: 'border-[#8B5CF6]/25 bg-[#8B5CF6]/[0.07] text-[var(--text-primary)] hover:border-[#EC4899]/60',
    count: 'text-[#7C3AED] dark:text-[#C4B5FD]',
  },
  'Full-Stack & Data': {
    bar: 'from-[#10B981] to-[#14B8A6]',
    active: 'border-[#10B981] bg-gradient-to-r from-[#10B981] to-[#0D9488] text-white shadow-[0_6px_18px_-6px_rgba(16,185,129,0.65)]',
    idle: 'border-[#10B981]/25 bg-[#10B981]/[0.07] text-[var(--text-primary)] hover:border-[#10B981]/60',
    count: 'text-[#059669] dark:text-[#6EE7B7]',
  },
  'DevOps & Tools': {
    bar: 'from-[#0EA5E9] to-[#6366F1]',
    active: 'border-[#0EA5E9] bg-gradient-to-r from-[#0EA5E9] to-[#6366F1] text-white shadow-[0_6px_18px_-6px_rgba(14,165,233,0.65)]',
    idle: 'border-[#0EA5E9]/25 bg-[#0EA5E9]/[0.07] text-[var(--text-primary)] hover:border-[#0EA5E9]/60',
    count: 'text-[#0284C7] dark:text-[#7DD3FC]',
  },
};

export function StackExplorer({ selectedSkills, onChangeSkills }: StackExplorerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [dragRect, setDragRect] = useState<DragRect | null>(null);
  const isDraggingRef = useRef(false);
  const didDragMoveRef = useRef(false);

  const toggleSkill = (name: string) => {
    if (selectedSkills.includes(name)) {
      onChangeSkills(selectedSkills.filter((s) => s !== name));
    } else {
      onChangeSkills([...selectedSkills, name]);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || e.pointerType === 'touch') return;
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    isDraggingRef.current = true;
    didDragMoveRef.current = false;
    setDragRect({ startX: x, startY: y, currentX: x, currentY: y });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

    setDragRect((prev) => {
      if (!prev) return null;
      if (Math.abs(x - prev.startX) > 8 || Math.abs(y - prev.startY) > 8) {
        didDragMoveRef.current = true;
      }
      return { ...prev, currentX: x, currentY: y };
    });
  };

  const finalizeDrag = () => {
    if (!isDraggingRef.current || !containerRef.current) return;
    isDraggingRef.current = false;

    if (dragRect && didDragMoveRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const left = Math.min(dragRect.startX, dragRect.currentX) + containerRect.left;
      const right = Math.max(dragRect.startX, dragRect.currentX) + containerRect.left;
      const top = Math.min(dragRect.startY, dragRect.currentY) + containerRect.top;
      const bottom = Math.max(dragRect.startY, dragRect.currentY) + containerRect.top;

      const hitSkills: string[] = [];
      Object.entries(pillRefs.current).forEach(([skillName, el]) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.left < right && r.right > left && r.top < bottom && r.bottom > top) {
          hitSkills.push(skillName);
        }
      });

      if (hitSkills.length > 0) {
        onChangeSkills(hitSkills);
      }
    }

    setDragRect(null);
  };

  const matchingFeaturedCount =
    selectedSkills.length === 0
      ? FEATURED_PROJECTS.length
      : FEATURED_PROJECTS.filter((p) =>
          selectedSkills.some((s) =>
            p.filterSkills.some((ps) => ps.toLowerCase() === s.toLowerCase())
          )
        ).length;

  const matchingArchiveCount =
    selectedSkills.length === 0
      ? ARCHIVE_REPOS.length
      : ARCHIVE_REPOS.filter((r) =>
          selectedSkills.some((s) =>
            r.filterSkills.some((rs) => rs.toLowerCase() === s.toLowerCase())
          )
        ).length;

  const rectBox = dragRect
    ? {
        left: Math.min(dragRect.startX, dragRect.currentX),
        top: Math.min(dragRect.startY, dragRect.currentY),
        width: Math.abs(dragRect.currentX - dragRect.startX),
        height: Math.abs(dragRect.currentY - dragRect.startY),
      }
    : null;

  return (
    <section id="stack" className="relative py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="font-display text-[clamp(1.9rem,4.5vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]">
              Tech Stack
            </h2>
            <p className="mt-2.5 flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <MousePointerSquareDashed className="h-4 w-4 text-[var(--accent-violet)]" />
              <span className="sm:hidden">Tap skills to filter projects below.</span>
              <span className="hidden sm:inline">Click or drag across skills to filter projects below.</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="font-mono-tech rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-1.5 text-[11px] text-[var(--text-secondary)]">
              <span className="font-semibold text-[var(--accent-emerald)]">
                {matchingFeaturedCount}
              </span>{' '}
              projects ·{' '}
              <span className="font-semibold text-[var(--accent-cyan)]">
                {matchingArchiveCount}
              </span>{' '}
              more
            </div>
            {selectedSkills.length > 0 && (
              <button
                type="button"
                data-cursor="pill"
                onClick={() => onChangeSkills([])}
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-violet)]/45 bg-[var(--accent-violet)]/14 px-3.5 py-1.5 text-[11px] text-[var(--text-primary)]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </motion.div>

        <motion.div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finalizeDrag}
          onPointerLeave={finalizeDrag}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-surface relative select-none overflow-hidden rounded-3xl p-5 sm:p-8"
        >
          {rectBox && didDragMoveRef.current && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-30 rounded-lg border-2 border-[#8B5CF6] bg-[#8B5CF6]/15"
              style={{
                left: rectBox.left,
                top: rectBox.top,
                width: rectBox.width,
                height: rectBox.height,
              }}
            />
          )}

          <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => {
              const palette = DOMAIN_PALETTE[group.domain] || DOMAIN_PALETTE['DevOps & Tools'];
              return (
                <div key={group.domain} className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                        {group.domain}
                      </h3>
                      <span className={`font-mono-tech text-[11px] font-semibold ${palette.count}`}>
                        {group.skills.length}
                      </span>
                    </div>
                    <div className={`h-[2.5px] w-full rounded-full bg-gradient-to-r ${palette.bar}`} />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const isSelected = selectedSkills.includes(skill.name);
                      return (
                        <button
                          key={skill.name}
                          ref={(el) => {
                            pillRefs.current[skill.name] = el;
                          }}
                          type="button"
                          data-cursor="pill"
                          data-cursor-tooltip={skill.context}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (!didDragMoveRef.current) {
                              toggleSkill(skill.name);
                            }
                          }}
                          aria-pressed={isSelected}
                          className={`font-mono-tech rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-all duration-200 ${
                            isSelected ? palette.active : palette.idle
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
