import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, MousePointer2, Sparkles, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { useCursorMode } from '../cursor/useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'More Work', href: '#archive' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { preference, togglePreference, isCoarsePointer } = useCursorMode();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [splashKey, setSplashKey] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setSplashKey((k) => k + 1);
    toggleTheme(e);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDark = theme === 'dark';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress hairline along the top edge */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#22D3EE] via-[#34D399] to-[#FB7185]"
      />

      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          style={{
            backgroundColor: scrolled ? 'var(--bg-nav-scrolled)' : 'var(--bg-nav)',
            borderColor: 'var(--border-hairline)',
          }}
          className="flex items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-xl transition-all duration-300 sm:px-5"
        >
          {/* Brand monogram */}
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 text-[var(--text-primary)] no-underline"
          >
            <span className="font-display flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] via-[#06B6D4] to-[#FB7185] text-xs font-bold tracking-[-0.03em] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              {PROFILE.monogram}
            </span>
            <span className="font-heading hidden text-sm font-semibold tracking-[-0.015em] sm:inline">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-mono-tech rounded-full px-3 py-1.5 text-[11px] tracking-[0.04em] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right controls: Theme Toggle + Cursor Toggle */}
          <div className="flex items-center gap-2">
            {/* Sun / Moon Theme Toggle with liquid squash recoil & local splash ring */}
            <motion.button
              type="button"
              onClick={handleThemeClick}
              whileTap={{ scale: 0.86 }}
              animate={splashKey > 0 ? { scale: [0.86, 1.08, 1] } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              data-cursor="pill"
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)]"
            >
              {splashKey > 0 && (
                <span
                  key={splashKey}
                  aria-hidden="true"
                  className={`animate-theme-splash pointer-events-none absolute inset-0 rounded-full border ${
                    isDark ? 'border-[#22D3EE]/70' : 'border-[#FBBF24]/80'
                  }`}
                />
              )}
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -65, opacity: 0, scale: 0.65 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 65, opacity: 0, scale: 0.65 }}
                    transition={{ duration: 0.22 }}
                    className="flex"
                  >
                    <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 65, opacity: 0, scale: 0.65 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -65, opacity: 0, scale: 0.65 }}
                    transition={{ duration: 0.22 }}
                    className="flex"
                  >
                    <Moon className="h-3.5 w-3.5 text-[#7C3AED]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {!isCoarsePointer && (
              <button
                type="button"
                onClick={togglePreference}
                data-cursor="pill"
                aria-label={`Switch cursor mode. Currently ${preference === 'studio' ? 'Studio' : 'Minimal'}.`}
                className={`font-mono-tech hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] tracking-[0.04em] transition-colors sm:inline-flex ${
                  preference === 'studio'
                    ? 'border-[var(--accent-violet)]/45 bg-[var(--accent-violet)]/12 text-[var(--text-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {preference === 'studio' ? (
                  <Sparkles className="h-3 w-3 text-[var(--accent-violet)]" />
                ) : (
                  <MousePointer2 className="h-3 w-3" />
                )}
                <span>{preference === 'studio' ? 'Studio' : 'Minimal'}</span>
              </button>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-chip)] text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-surface mt-2 overflow-hidden rounded-2xl p-3 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-mono-tech block rounded-xl px-4 py-2.5 text-xs tracking-[0.06em] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="mt-1 border-t border-[var(--border-hairline)] pt-2">
                  <button
                    type="button"
                    onClick={handleThemeClick}
                    className="font-mono-tech flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-left text-xs tracking-[0.06em] text-[var(--text-primary)] hover:bg-[var(--bg-chip)]"
                  >
                    {isDark ? (
                      <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
                    ) : (
                      <Moon className="h-3.5 w-3.5 text-[#7C3AED]" />
                    )}
                    <span>Switch to {isDark ? 'Light' : 'Dark'} Theme</span>
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
