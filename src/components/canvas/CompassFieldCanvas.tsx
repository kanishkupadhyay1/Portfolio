import { useLayoutEffect, useRef } from 'react';
import { useCursorMode } from '../cursor/useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

/**
 * Ultra-light Hero Compass Field Canvas:
 * - DPR capped at 1.5
 * - Spacing 68px (~150–200 dashes on desktop)
 * - Batched drawing: TWO stroke() calls total (resting + active) — ZERO save/restore/translate
 * - True sleep-when-idle RAF: stops automatically once all dashes settle!
 * - Wakes immediately on pointermove, pointerleave, resize, or theme change
 */
export function CompassFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isEnhancedActive, prefersReducedMotion, isCoarsePointer, pointerPosRef, subscribePointer } =
    useCursorMode();
  const { theme } = useTheme();

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isLight = theme === 'light';
    const baseStroke = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(161, 174, 194, 0.13)';
    const activeStroke = isLight ? 'rgba(124, 58, 237, 0.56)' : 'rgba(139, 92, 246, 0.62)';

    const spacing = 68;
    const maxRadius = 250;
    const maxRadiusSq = maxRadius * maxRadius;

    let width = 0;
    let height = 0;
    let count = 0;
    let cx = new Float32Array(0);
    let cy = new Float32Array(0);
    let angles = new Float32Array(0);
    let isVisible = true;
    let rafId: number | null = null;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      count = cols * rows;
      cx = new Float32Array(count);
      cy = new Float32Array(count);
      angles = new Float32Array(count);

      let k = 0;
      for (let r = 0; r < rows; r++) {
        const y = r * spacing + spacing * 0.5;
        for (let c = 0; c < cols; c++) {
          cx[k] = c * spacing + spacing * 0.5;
          cy[k] = y;
          angles[k] = 0;
          k++;
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = baseStroke;
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const x = cx[i];
        const y = cy[i];
        ctx.moveTo(x - 4.5, y);
        ctx.lineTo(x + 4.5, y);
      }
      ctx.stroke();
    };

    const render = () => {
      rafId = null;
      if (!isVisible) return;

      const rect = canvas.getBoundingClientRect();
      const ptr = pointerPosRef.current;
      const px = ptr.x - rect.left;
      const py = ptr.y - rect.top;
      const pointerInside =
        ptr.active && isEnhancedActive && px > -maxRadius && py > -maxRadius && px < width + maxRadius && py < height + maxRadius;

      let moving = false;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1.15;
      ctx.lineCap = 'round';

      // Two batched path passes (zero per-dash stroke calls!)
      const activeIndices: number[] = [];

      ctx.strokeStyle = baseStroke;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const x = cx[i];
        const y = cy[i];
        let targetAngle = 0;
        let isNear = false;

        if (pointerInside) {
          const dx = px - x;
          const dy = py - y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxRadiusSq) {
            targetAngle = Math.atan2(dy, dx);
            isNear = true;
          }
        }

        let diff = targetAngle - angles[i];
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        if (Math.abs(diff) > 0.006) {
          angles[i] += diff * 0.16;
          moving = true;
        } else {
          angles[i] = targetAngle;
        }

        if (isNear) {
          activeIndices.push(i);
        } else {
          const a = angles[i];
          const hx = Math.cos(a) * 4.5;
          const hy = Math.sin(a) * 4.5;
          ctx.moveTo(x - hx, y - hy);
          ctx.lineTo(x + hx, y + hy);
        }
      }
      ctx.stroke();

      if (activeIndices.length > 0) {
        ctx.strokeStyle = activeStroke;
        ctx.beginPath();
        for (let j = 0; j < activeIndices.length; j++) {
          const i = activeIndices[j];
          const x = cx[i];
          const y = cy[i];
          const a = angles[i];
          const hx = Math.cos(a) * 7.5;
          const hy = Math.sin(a) * 7.5;
          ctx.moveTo(x - hx, y - hy);
          ctx.lineTo(x + hx, y + hy);
        }
        ctx.stroke();
      }

      // Sleep automatically once all dashes settle!
      if (moving && isVisible) {
        rafId = requestAnimationFrame(render);
      }
    };

    const wake = () => {
      if (isVisible && rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    resize();

    if (prefersReducedMotion || isCoarsePointer || !isEnhancedActive) {
      drawStatic();
      const onResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

    // Immediate synchronous single draw so View Transitions captures updated theme colors cleanly
    render();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) wake();
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const unsub = subscribePointer(wake);
    const onResize = () => {
      resize();
      render();
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
      unsub();
      window.removeEventListener('resize', onResize);
    };
  }, [isEnhancedActive, prefersReducedMotion, isCoarsePointer, pointerPosRef, subscribePointer, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
