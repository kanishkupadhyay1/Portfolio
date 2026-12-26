import { useLayoutEffect, useRef } from 'react';
import { useCursorMode } from '../cursor/useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

export function CompassFieldCanvas() {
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
    const spacing = 46;
    const maxRadius = 280;

    let cols = 0;
    let rows = 0;
    let angles: Float32Array = new Float32Array(0);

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

      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
      angles = new Float32Array(cols * rows);
    };

    const baseStroke = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(161, 174, 194, 0.12)';

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = baseStroke;
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';
      for (let r = 0; r < rows; r++) {
        const y = r * spacing + spacing * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * spacing + spacing * 0.5;
          ctx.beginPath();
          ctx.moveTo(x - 4.5, y);
          ctx.lineTo(x + 4.5, y);
          ctx.stroke();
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

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';

      const pointerActive =
        isEnhancedActive && px > -120 && py > -120 && px < width + 120 && py < height + 120;

      for (let r = 0; r < rows; r++) {
        const y = r * spacing + spacing * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * spacing + spacing * 0.5;
          const idx = r * cols + c;

          const dx = px - x;
          const dy = py - y;
          const dist = Math.hypot(dx, dy);

          let targetAngle = 0;
          let influence = 0;

          if (pointerActive && dist < maxRadius) {
            influence = 1 - dist / maxRadius;
            targetAngle = Math.atan2(dy, dx);
          }

          let diff = targetAngle - angles[idx];
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          angles[idx] += diff * 0.14;

          const halfLen = 4.2 + influence * 4.8;
          const cos = Math.cos(angles[idx]);
          const sin = Math.sin(angles[idx]);

          if (influence > 0.05) {
            const alpha = (isLight ? 0.2 : 0.16) + influence * 0.44;
            ctx.strokeStyle =
              influence > 0.45
                ? `rgba(${isLight ? '124, 58, 237' : '139, 92, 246'}, ${alpha.toFixed(3)})`
                : `rgba(${isLight ? '8, 145, 178' : '34, 211, 238'}, ${alpha.toFixed(3)})`;
          } else {
            ctx.strokeStyle = baseStroke;
          }

          ctx.beginPath();
          ctx.moveTo(x - cos * halfLen, y - sin * halfLen);
          ctx.lineTo(x + cos * halfLen, y + sin * halfLen);
          ctx.stroke();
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
