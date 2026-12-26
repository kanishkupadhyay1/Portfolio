import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../../data/profile';

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = 'ku-preloader-seen';

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      alreadySeen = false;
    }

    if (reducedMotion || alreadySeen) {
      onComplete();
      return;
    }

    setVisible(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }

    const duration = 820;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - pct, 2.4);
      setProgress(Math.round(eased * 100));
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 80);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          style={{ backgroundColor: 'var(--bg-primary)' }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center px-6"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#06B6D4] to-[#FB7185] shadow-[0_18px_48px_-12px_rgba(124,58,237,0.55)]"
            >
              <span className="font-display text-3xl font-bold tracking-[-0.04em] text-white">
                {PROFILE.monogram}
              </span>
            </motion.div>

            <div className="w-48 space-y-2">
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
                <div
                  className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#FB7185]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="font-mono-tech flex items-center justify-between text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
                <span>LOADING</span>
                <span className="text-[var(--text-primary)]">{String(progress).padStart(3, '0')}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
