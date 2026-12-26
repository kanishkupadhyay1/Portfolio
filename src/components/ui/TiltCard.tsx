import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useCursorMode } from '../cursor/useCursorMode';

interface TiltCardProps {
  children: (depth: { x: MotionValue<number>; y: MotionValue<number> }) => ReactNode;
  className?: string;
  cursorLabel?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

/**
 * Subtle 3D perspective Tilt Card (max ±5°) with spring reset,
 * specular radial glare edge, and exported depth motion values for internal 3D parallax layers.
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
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smoothX = useSpring(mx, { stiffness: 240, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 240, damping: 24 });

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 260,
    damping: 26,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (isEnhancedActive && !prefersReducedMotion) {
      mx.set(nx - 0.5);
      my.set(ny - 0.5);
    }
    setGlare({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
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
        style={{
          rotateX: isEnhancedActive && !prefersReducedMotion ? rotateX : 0,
          rotateY: isEnhancedActive && !prefersReducedMotion ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full overflow-hidden rounded-2xl transition-all duration-300 ${className}`}
      >
        {/* Specular radial glare edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: glare.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.16), transparent 62%)`,
          }}
        />
        {children({ x: smoothX, y: smoothY })}
      </motion.div>
    </div>
  );
}
