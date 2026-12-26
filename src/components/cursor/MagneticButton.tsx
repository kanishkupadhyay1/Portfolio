import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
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
  strength = 0.28,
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

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEnhancedActive || prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-10, Math.min(10, dx * strength)));
    rawY.set(Math.max(-10, Math.min(10, dy * strength)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const commonProps = {
    'data-cursor': 'snap',
    'data-cursor-tooltip': tooltip,
    'aria-label': ariaLabel,
    className,
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex"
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
    </motion.div>
  );
}
