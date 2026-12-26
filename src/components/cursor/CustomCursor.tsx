import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCursorMode } from './useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Ultra-light Custom Cursor:
 * - Single unified sleeping RAF loop for Dot + Ring + Invert + Tooltip (zero idle CPU!)
 * - Pure transform: translate3d(...) — never animates top/left/width/height on pointermove
 * - mix-blend-mode: difference ONLY mounted while hovering Hero <h1> display name
 * - Click Ripple capped to max 2 concurrent CSS @keyframes spans (self-removed on animationend)
 */
export function CustomCursor() {
  const { isEnhancedActive, pointerPosRef, subscribePointer, visual, burstEvents } =
    useCursorMode();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const invertRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const rippleLayerRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef(visual);
  visualRef.current = visual;

  // Single unified sleeping RAF loop tracking pointer with damped lerp
  useEffect(() => {
    if (!isEnhancedActive) return;

    let rafId: number | null = null;
    let rx = pointerPosRef.current.x;
    let ry = pointerPosRef.current.y;

    const tick = () => {
      const target = pointerPosRef.current;
      const v = visualRef.current;
      const snapTarget =
        (v.variant === 'snap' || v.variant === 'pill') && v.snapBounds ? v.snapBounds : null;

      const tx = snapTarget ? snapTarget.x : target.x;
      const ty = snapTarget ? snapTarget.y : target.y;

      rx += (tx - rx) * 0.22;
      ry += (ty - ry) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (invertRef.current) {
        invertRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (tooltipRef.current) {
        tooltipRef.current.style.transform = `translate3d(${rx + 18}px, ${ry + 18}px, 0)`;
      }

      if (Math.abs(tx - rx) > 0.15 || Math.abs(ty - ry) > 0.15) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const wake = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const unsub = subscribePointer(wake);
    wake();

    return () => {
      unsub();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isEnhancedActive, pointerPosRef, subscribePointer, visual.variant, visual.snapBounds]);

  // Capped max 2 concurrent CSS @keyframes click ripple spans
  useEffect(() => {
    if (!isEnhancedActive) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || e.pointerType !== 'mouse') return;
      const container = rippleLayerRef.current;
      if (!container) return;

      while (container.childElementCount >= 2) {
        container.firstElementChild?.remove();
      }

      const ripple = document.createElement('span');
      ripple.className = 'animate-click-ripple';
      ripple.style.position = 'fixed';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.style.width = '14px';
      ripple.style.height = '14px';
      ripple.style.borderRadius = '999px';
      ripple.style.border = isLight
        ? '1.5px solid rgba(124, 58, 237, 0.72)'
        : '1.5px solid rgba(139, 92, 246, 0.8)';
      ripple.style.pointerEvents = 'none';
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
      container.appendChild(ripple);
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
              animate={{ scale: 2.2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="block h-10 w-10 rounded-full border-2 border-[#10B981]"
            />
            {BURST_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const dist = idx % 2 === 0 ? 44 : 32;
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
                  transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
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
  const activeRingColor = isLight ? 'rgba(124, 58, 237, 0.8)' : 'rgba(139, 92, 246, 0.84)';
  const labelBg = isLight ? 'rgba(15, 23, 42, 0.94)' : 'rgba(139, 92, 246, 0.95)';
  const labelText = isLight ? '#FAF7F2' : '#FFFFFF';
  const dotColor = isLight ? '#0F172A' : '#F8FAFC';

  const ringW =
    (isSnap || isPill) && visual.snapBounds
      ? visual.snapBounds.width
      : isLabel
        ? 108
        : isMagnifier
          ? 52
          : isCrosshair
            ? 24
            : isLink
              ? 44
              : 34;

  const ringH =
    (isSnap || isPill) && visual.snapBounds
      ? visual.snapBounds.height
      : isLabel
        ? 32
        : isMagnifier
          ? 52
          : isCrosshair
            ? 24
            : isLink
              ? 44
              : 34;

  return (
    <>
      <div
        ref={rippleLayerRef}
        className="pointer-events-none fixed inset-0 z-[115]"
        aria-hidden="true"
      />

      {renderBursts}

      {/* Mount mix-blend-mode: difference strictly while hovering Hero <h1> */}
      {isInvert && !isHidden && (
        <div ref={invertRef} aria-hidden="true" className="studio-cursor-layer hero-invert-circle" />
      )}

      {/* Outer Ring / Snap Lock / Pill Outline / Label */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="studio-cursor-layer pointer-events-none fixed top-0 left-0 z-[120] flex items-center justify-center transition-[opacity,width,height,background-color,border-color] duration-150 ease-out"
        style={{
          transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%)',
          willChange: 'transform',
          opacity: isHidden || isInvert || isText ? 0 : 1,
          width: ringW,
          height: ringH,
          borderRadius:
            (isSnap || isPill) && visual.snapBounds ? visual.snapBounds.borderRadius : 999,
          backgroundColor: isLabel
            ? labelBg
            : isMagnifier
              ? isLight
                ? 'rgba(255,255,255,0.88)'
                : 'rgba(18,22,36,0.88)'
              : 'transparent',
          border: `${isPill ? 1.5 : 1}px solid ${
            isPill
              ? activeRingColor
              : isSnap
                ? activeRingColor
                : isCrosshair
                  ? '#10B981'
                  : isLink
                    ? activeRingColor
                    : isLabel
                      ? 'rgba(255,255,255,0.22)'
                      : baseRingColor
          }`,
        }}
      >
        {isLabel && visual.label ? (
          <span
            style={{ color: labelText }}
            className="font-mono-tech whitespace-nowrap text-[10px] font-semibold tracking-[0.14em]"
          >
            {visual.label}
          </span>
        ) : null}
        {isMagnifier ? (
          <span className="font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-[var(--text-primary)]">
            ZOOM
          </span>
        ) : null}
      </div>

      {/* Center locked dot (hidden on pill/label/invert) */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="studio-cursor-layer pointer-events-none fixed top-0 left-0 z-[121]"
        style={{
          transform: 'translate3d(-200px, -200px, 0) translate(-50%, -50%)',
          willChange: 'transform',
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
      />

      {/* Opaque fast contextual tooltip pill (NO backdrop-filter) */}
      {visual.tooltip && !isHidden && (
        <div
          ref={tooltipRef}
          aria-hidden="true"
          className="studio-cursor-layer glass-surface pointer-events-none fixed top-0 left-0 z-[122] max-w-[240px] rounded-full px-3 py-1 text-[11px] leading-snug text-[var(--text-primary)]"
          style={{ transform: 'translate3d(-200px, -200px, 0)' }}
        >
          <span className="font-mono-tech">{visual.tooltip}</span>
        </div>
      )}
    </>
  );
}
