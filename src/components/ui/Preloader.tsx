import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../../data/profile';

interface PreloaderProps {
  onComplete: () => void;
}

const SESSION_KEY = 'ku-preloader-seen';

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState(false);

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

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 560);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          style={{ backgroundColor: 'var(--bg-primary)' }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center px-6"
        >
          <div className="flex flex-col items-center gap-5">
            <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#06B6D4] to-[#FB7185] shadow-lg">
              <span className="font-display text-3xl font-bold tracking-[-0.04em] text-white">
                {PROFILE.monogram}
              </span>
            </div>

            <div className="h-[3px] w-40 overflow-hidden rounded-full bg-[var(--border-hairline)]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] to-[#FB7185]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
