import { useEffect, useRef } from 'react';
import { motion, useSpring, AnimatePresence } from 'framer-motion';
import { useCursorMode } from './useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function CustomCursor() {
  const { isEnhancedActive, pointerX, pointerY, visual, burstEvents } = useCursorMode();
  const { theme } = useTheme();
  const rippleLayerRef = useRef<HTMLDivElement | null>(null);

  const isLight = theme === 'light';

  // Damped spring physics for the lag ring
  const ringX = useSpring(pointerX, { stiffness: 280, damping: 28, mass: 0.45 });
  const ringY = useSpring(pointerY, { stiffness: 280, damping: 28, mass: 0.45 });
  const tooltipX = useSpring(pointerX, { stiffness: 320, damping: 32, mass: 0.4 });
  const tooltipY = useSpring(pointerY, { stiffness: 320, damping: 32, mass: 0.4 });

  // Single restrained Click Ripple (max 450ms) imperatively mounted to avoid re-renders
  useEffect(() => {
    if (!isEnhancedActive) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || e.pointerType !== 'mouse') return;
      const container = rippleLayerRef.current;
      if (!container) return;

      const ripple = document.createElement('span');
      ripple.style.position = 'fixed';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.style.width = '14px';
      ripple.style.height = '14px';
      ripple.style.borderRadius = '999px';
      ripple.style.border = isLight
        ? '1.5px solid rgba(124, 58, 237, 0.72)'
        : '1.5px solid rgba(139, 92, 246, 0.78)';
      ripple.style.transform = 'translate(-50%, -50%) scale(0.6)';
      ripple.style.opacity = '0.9';
      ripple.style.pointerEvents = 'none';
      ripple.style.transition =
        'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease-out';

      container.appendChild(ripple);
      requestAnimationFrame(() => {
        ripple.style.transform = 'translate(-50%, -50%) scale(3.4)';
        ripple.style.opacity = '0';
      });
      window.setTimeout(() => {
        ripple.remove();
      }, 450);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [isEnhancedActive, isLight]);

  const renderBursts = (
    <div className="pointer-events-none fixed inset-0 z-[125] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {burstEvents.map((burst) => (
          <div
            key={burst.id}
            style={{
              position: 'fixed',
              left: burst.x,
              top: burst.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <motion.span
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 2.3, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="block h-10 w-10 rounded-full border-2 border-[#10B981]"
            />
            {BURST_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const dist = idx % 2 === 0 ? 48 : 34;
              const color =
                idx % 4 === 0
                  ? '#8B5CF6'
                  : idx % 4 === 1
                    ? '#10B981'
                    : idx % 4 === 2
                      ? '#06B6D4'
                      : '#FB7185';
              return (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(rad) * dist,
                    y: Math.sin(rad) * dist,
                    scale: 0.4,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '50%',
                    width: idx % 2 === 0 ? '8px' : '5px',
                    height: '2.5px',
                    borderRadius: '999px',
                    backgroundColor: color,
                    transformOrigin: 'center',
                    rotate: `${deg}deg`,
                    marginLeft: '-4px',
                    marginTop: '-1px',
                  }}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );

  if (!isEnhancedActive) {
    return renderBursts;
  }

  const isHidden = visual.variant === 'hidden';
  const isInvert = visual.variant === 'invert';
  const isLabel = visual.variant === 'label';
  const isSnap = visual.variant === 'snap' && visual.snapBounds !== null;
  const isPill = visual.variant === 'pill' && visual.snapBounds !== null;
  const isText = visual.variant === 'text';
  const isCrosshair = visual.variant === 'crosshair';
  const isMagnifier = visual.variant === 'magnifier';
  const isLink = visual.variant === 'link';

  const baseRingColor = isLight ? 'rgba(15, 23, 42, 0.34)' : 'rgba(248, 250, 252, 0.42)';
  const activeRingColor = isLight ? 'rgba(124, 58, 237, 0.78)' : 'rgba(139, 92, 246, 0.82)';
  const labelBg = isLight ? 'rgba(15, 23, 42, 0.92)' : 'rgba(139, 92, 246, 0.94)';
  const labelText = isLight ? '#FAF7F2' : '#FFFFFF';
  const dotColor = isLight ? '#0F172A' : '#F8FAFC';

  return (
    <>
      <div
        ref={rippleLayerRef}
        className="pointer-events-none fixed inset-0 z-[115]"
        aria-hidden="true"
      />

      {renderBursts}

      {/* Invert Circle (strictly on giant Hero display name) */}
      <motion.div
        aria-hidden="true"
        className="studio-cursor-layer pointer-events-none fixed top-0 left-0 z-[119] rounded-full bg-white"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          mixBlendMode: 'difference',
        }}
        animate={{
          width: isInvert ? 96 : 0,
          height: isInvert ? 96 : 0,
          opacity: isInvert && !isHidden ? 1 : 0,
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Outer Lag Ring / Snap Lock / Pill Outline / View Label */}
      <motion.div
        aria-hidden="true"
        className="studio-cursor-layer pointer-events-none fixed top-0 left-0 z-[120] flex items-center justify-center"
        style={{
          x: (isSnap || isPill) && visual.snapBounds ? visual.snapBounds.x : ringX,
          y: (isSnap || isPill) && visual.snapBounds ? visual.snapBounds.y : ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isHidden || isInvert || isText ? 0 : 1,
          width:
            (isSnap || isPill) && visual.snapBounds
              ? visual.snapBounds.width
              : isLabel
                ? 112
                : isMagnifier
                  ? 54
                  : isCrosshair
                    ? 24
                    : isLink
                      ? 46
                      : 34,
          height:
            (isSnap || isPill) && visual.snapBounds
              ? visual.snapBounds.height
              : isLabel
                ? 34
                : isMagnifier
                  ? 54
                  : isCrosshair
                    ? 24
                    : isLink
                      ? 46
                      : 34,
          borderRadius:
            (isSnap || isPill) && visual.snapBounds ? visual.snapBounds.borderRadius : 999,
          backgroundColor: isLabel
            ? labelBg
            : isMagnifier
              ? isLight
                ? 'rgba(255, 255, 255, 0.7)'
                : 'rgba(19, 24, 38, 0.58)'
              : isSnap
                ? isLight
                  ? 'rgba(124, 58, 237, 0.06)'
                  : 'rgba(139, 92, 246, 0.08)'
                : 'rgba(0, 0, 0, 0)',
          borderColor: isPill
            ? isLight
              ? 'rgba(124, 58, 237, 0.65)'
              : 'rgba(248, 250, 252, 0.55)'
            : isSnap
              ? activeRingColor
              : isCrosshair
                ? 'rgba(16, 185, 129, 0.9)'
                : isLink
                  ? activeRingColor
                  : isLabel
                    ? 'rgba(255, 255, 255, 0.25)'
                    : baseRingColor,
          borderWidth: isPill ? 1.5 : 1,
          borderStyle: 'solid',
          backdropFilter: isLabel || isMagnifier ? 'blur(10px)' : 'none',
        }}
        transition={{
          type: 'spring',
          stiffness: 390,
          damping: 30,
          mass: 0.4,
        }}
      >
        <AnimatePresence mode="wait">
          {isLabel && visual.label ? (
            <motion.span
              key={visual.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16 }}
              style={{ color: labelText }}
              className="font-mono-tech whitespace-nowrap text-[10px] font-semibold tracking-[0.14em]"
            >
              {visual.label}
            </motion.span>
          ) : null}
          {isMagnifier ? (
            <motion.span
              key="mag-plus"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono-tech text-[10px] font-semibold tracking-[0.12em] text-[var(--text-primary)]"
            >
              ZOOM
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>

      {/* Center locked 6px Dot (hidden on pill/label/invert so compact text is NEVER covered!) */}
      <motion.div
        aria-hidden="true"
        className="studio-cursor-layer pointer-events-none fixed top-0 left-0 z-[121]"
        style={{
          x: pointerX,
          y: pointerY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isHidden || isInvert || isLabel || isMagnifier || isPill ? 0 : 1,
          width: isText ? 2 : isCrosshair ? 4 : 6,
          height: isText ? 22 : isCrosshair ? 4 : 6,
          borderRadius: isText ? 2 : 999,
          backgroundColor: isCrosshair
            ? '#10B981'
            : isText
              ? 'var(--accent-violet)'
              : dotColor,
        }}
        transition={{ duration: 0.14 }}
      />

      {/* Contextual Floating Tooltip Pill */}
      <AnimatePresence>
        {visual.tooltip && !isHidden ? (
          <motion.div
            key="cursor-tooltip"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{
              x: tooltipX,
              y: tooltipY,
              translateX: '18px',
              translateY: '18px',
            }}
            className="glass-surface pointer-events-none fixed top-0 left-0 z-[122] max-w-[260px] rounded-full px-3 py-1.5 text-[11px] leading-snug text-[var(--text-primary)] shadow-lg"
          >
            <span className="font-mono-tech">{visual.tooltip}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
