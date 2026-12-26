import { useLayoutEffect, useRef } from 'react';
import { useCursorMode } from '../cursor/useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

export function GridBulgeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isEnhancedActive, prefersReducedMotion, pointerX, pointerY } = useCursorMode();
  const { theme } = useTheme();

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isLight = theme === 'light';
    let rafId: number | null = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    const spacing = 34;
    const radius = 150;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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
      ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(161, 174, 194, 0.14)';
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const render = () => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const px = pointerX.get() - rect.left;
      const py = pointerY.get() - rect.top;
      const active =
        isEnhancedActive &&
        px > -radius &&
        py > -radius &&
        px < width + radius &&
        py < height + radius;

      ctx.clearRect(0, 0, width, height);

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const dx = x - px;
          const dy = y - py;
          const dist = Math.hypot(dx, dy);

          let drawX = x;
          let drawY = y;
          let dotR = 1.0;
          let alpha = isLight ? 0.11 : 0.13;
          let useAccent = false;

          if (active && dist < radius && dist > 0.1) {
            const t = 1 - dist / radius;
            const eased = t * t;
            const push = eased * 9;
            drawX = x + (dx / dist) * push;
            drawY = y + (dy / dist) * push;
            dotR = 1.0 + eased * 2.2;
            alpha = (isLight ? 0.16 : 0.15) + eased * 0.48;
            useAccent = eased > 0.25;
          }

          ctx.fillStyle = useAccent
            ? `rgba(${isLight ? '124, 58, 237' : '139, 92, 246'}, ${alpha.toFixed(3)})`
            : isLight
              ? `rgba(15, 23, 42, ${alpha.toFixed(3)})`
              : `rgba(161, 174, 194, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();

    if (prefersReducedMotion || !isEnhancedActive) {
      drawStatic();
      const onResize = () => {
        resize();
        drawStatic();
      };
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && rafId === null) {
          rafId = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);
    window.addEventListener('resize', resize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [isEnhancedActive, prefersReducedMotion, pointerX, pointerY, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
