import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import type { PhotoSlot } from '../../data/profile';

interface PhotoLightboxProps {
  slot: PhotoSlot | null;
  onClose: () => void;
}

/**
 * Clean contrasting Lightbox for inspecting any sticker cutout / original portrait
 * with a toggleable 1.85x Magnifier lens.
 */
export function PhotoLightbox({ slot, onClose }: PhotoLightboxProps) {
  const [zoomEnabled, setZoomEnabled] = useState(true);
  const [lensPos, setLensPos] = useState({ x: 50, y: 50, active: false });
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const imgContainerRef = useRef<HTMLDivElement | null>(null);

  const displaySrc = slot?.originalSrc || slot?.src || null;

  useEffect(() => {
    if (!slot) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [slot, onClose]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgContainerRef.current) return;
    const rect = imgContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLensPos({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
      active: true,
    });
  };

  return (
    <AnimatePresence>
      {slot && displaySrc && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={slot.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--bg-surface-solid)',
              borderColor: 'var(--border-hairline)',
            }}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border p-4 shadow-2xl sm:p-5"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
              <div>
                <p className="font-heading text-sm font-semibold text-[var(--text-primary)]">
                  {slot.caption}
                </p>
                <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {slot.subcaption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-cursor="pill"
                  onClick={() => setZoomEnabled((v) => !v)}
                  className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] transition-colors ${
                    zoomEnabled
                      ? 'border-[var(--accent-violet)] bg-[var(--accent-violet)]/15 text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)]'
                  }`}
                >
                  <Search className="h-3.5 w-3.5" />
                  Magnifier {zoomEnabled ? 'ON' : 'OFF'}
                </button>
                <button
                  ref={closeBtnRef}
                  type="button"
                  data-cursor="pill"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={imgContainerRef}
              onMouseMove={handleMove}
              onMouseLeave={() => setLensPos((p) => ({ ...p, active: false }))}
              data-cursor={zoomEnabled ? 'magnifier' : undefined}
              data-cursor-label={zoomEnabled ? '1.8x' : undefined}
              className="relative max-h-[72vh] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.16),rgba(11,13,23,0.92)_75%)]"
            >
              <img
                src={displaySrc}
                alt={slot.alt}
                className="editorial-photo-natural mx-auto max-h-[72vh] w-full object-contain"
              />

              {zoomEnabled && lensPos.active && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#8B5CF6] shadow-[0_0_32px_rgba(0,0,0,0.65)]"
                  style={{
                    left: `${lensPos.x}%`,
                    top: `${lensPos.y}%`,
                    backgroundImage: `url(${displaySrc})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '185%',
                    backgroundPosition: `${lensPos.x}% ${lensPos.y}%`,
                  }}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
