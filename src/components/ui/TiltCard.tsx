import { useRef, type ReactNode } from 'react';
import { useCursorMode } from '../cursor/useCursorMode';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * Zero-Re-Render TiltCard:
 * - Single throttled pointermove RAF updates CSS variables (--tilt-x, --tilt-y, --glare-x, --glare-y)
 * - Glare pseudo-element moves strictly via transform + opacity (zero background-image repaint!)
 * - Flat perspective(960px) without deep preserve-3d nesting overhead
 */
export function TiltCard({
  children,
  className = '',
  cursorLabel,
  onClick,
  ariaLabel,
}: TiltCardProps) {
  const { isEnhancedActive, prefersReducedMotion } = useCursorMode();
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const cx = e.clientX;
    const cy = e.clientY;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (cx - rect.left) / rect.width - 0.5;
      const ny = (cy - rect.top) / rect.height - 0.5;

      el.dataset.hovered = 'true';
      el.style.setProperty('--glare-x', `${(nx * rect.width * 0.65).toFixed(1)}px`);
      el.style.setProperty('--glare-y', `${(ny * rect.height * 0.65).toFixed(1)}px`);
      if (isEnhancedActive && !prefersReducedMotion) {
        el.style.setProperty('--tilt-x', `${(-ny * 8.5).toFixed(2)}deg`);
        el.style.setProperty('--tilt-y', `${(nx * 8.5).toFixed(2)}deg`);
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = ref.current;
    if (!el) return;
    el.dataset.hovered = 'false';
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      ref={ref}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
      data-cursor-label={cursorLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card-node relative h-full overflow-hidden rounded-2xl ${className}`}
    >
      <div aria-hidden="true" className="tilt-card-glare" />
      {children}
    </div>
  );
}
