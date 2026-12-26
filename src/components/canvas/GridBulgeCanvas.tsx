import { useLayoutEffect, useRef } from 'react';
import { useCursorMode } from '../cursor/useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

/**
 * Ultra-light Archive Grid Bulge Canvas:
 * - DPR capped at 1.5
 * - Spatial culling inside cursor bounding box [px - r, px + r] × [py - r, py + r]
 * - Resting dots drawn in ONE single batched beginPath()/fill() pass
 * - True sleep-when-idle RAF (no continuous loop while idle or off-screen!)
 */
export function GridBulgeCanvas() {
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
    const baseFill = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(161, 174, 194, 0.14)';
    const accentFill = isLight ? 'rgba(124, 58, 237, 0.56)' : 'rgba(139, 92, 246, 0.62)';

    const spacing = 38;
    const radius = 140;
    let width = 0;
    let height = 0;
    let isVisible = false;
    let rafId: number | null = null;
    let lastDrawnActive = false;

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
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = baseFill;
      ctx.beginPath();
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          ctx.moveTo(x + 1.1, y);
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const render = () => {
      rafId = null;
      if (!isVisible && lastDrawnActive) return;

      const rect = canvas.getBoundingClientRect();
      const ptr = pointerPosRef.current;
      const px = ptr.x - rect.left;
      const py = ptr.y - rect.top;
      const inside =
        ptr.active &&
        isEnhancedActive &&
        px > -radius &&
        py > -radius &&
        px < width + radius &&
        py < height + radius;

      if (!inside) {
        if (lastDrawnActive) {
          drawStatic();
          lastDrawnActive = false;
        }
        return;
      }

      lastDrawnActive = true;
      ctx.clearRect(0, 0, width, height);

      const minX = px - radius;
      const maxX = px + radius;
      const minY = py - radius;
      const maxY = py + radius;

      // Pass 1: all resting dots in one batched fill()
      ctx.fillStyle = baseFill;
      ctx.beginPath();
      const near: Array<{ x: number; y: number; r: number }> = [];

      for (let y = spacing / 2; y < height; y += spacing) {
        const inRow = y >= minY && y <= maxY;
        for (let x = spacing / 2; x < width; x += spacing) {
          if (inRow && x >= minX && x <= maxX) {
            const dx = x - px;
            const dy = y - py;
            const dist = Math.hypot(dx, dy);
            if (dist < radius && dist > 0.1) {
              const t = 1 - dist / radius;
              const eased = t * t;
              const push = eased * 8;
              near.push({
                x: x + (dx / dist) * push,
                y: y + (dy / dist) * push,
                r: 1.1 + eased * 2.1,
              });
              continue;
            }
          }
          ctx.moveTo(x + 1.1, y);
          ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      // Pass 2: affected dots inside cursor bounding square
      if (near.length > 0) {
        ctx.fillStyle = accentFill;
        ctx.beginPath();
        for (let i = 0; i < near.length; i++) {
          const d = near[i];
          ctx.moveTo(d.x + d.r, d.y);
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    const wake = () => {
      if (isVisible && rafId === null) {
        rafId = requestAnimationFrame(render);
      }
    };

    resize();
    // Synchronous resting draw so View Transitions captures updated theme color immediately
    drawStatic();

    if (prefersReducedMotion || isCoarsePointer || !isEnhancedActive) {
      const onResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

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
      drawStatic();
      lastDrawnActive = false;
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
