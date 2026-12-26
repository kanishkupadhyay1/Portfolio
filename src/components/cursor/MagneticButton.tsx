import { useRef, type ReactNode } from 'react';
import { useCursorMode } from './useCursorMode';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  ariaLabel?: string;
  tooltip?: string;
  download?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.25,
  href,
  target,
  rel,
  onClick,
  ariaLabel,
  tooltip,
  download,
  type = 'button',
}: MagneticButtonProps) {
  const { isEnhancedActive, prefersReducedMotion } = useCursorMode();
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEnhancedActive || prefersReducedMotion || !ref.current) return;
    const cx = e.clientX;
    const cy = e.clientY;
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = Math.max(-8, Math.min(8, (cx - (rect.left + rect.width / 2)) * strength));
      const dy = Math.max(-8, Math.min(8, (cy - (rect.top + rect.height / 2)) * strength));
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const commonProps = {
    'data-cursor': 'snap',
    'data-cursor-tooltip': tooltip,
    'aria-label': ariaLabel,
    className,
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex transition-transform duration-200 ease-out"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          onClick={onClick}
          {...commonProps}
        >
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} {...commonProps}>
          {children}
        </button>
      )}
    </div>
  );
}
