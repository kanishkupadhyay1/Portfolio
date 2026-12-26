import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Github,
  Linkedin,
  Code2,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  MousePointer2,
  Sun,
  Moon,
} from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../../data/profile';
import { HoldToCopyButton } from '../ui/HoldToCopyButton';
import { MagneticButton } from '../cursor/MagneticButton';
import { useCursorMode } from '../cursor/useCursorMode';
import { useTheme } from '../theme/ThemeProvider';

const SOCIAL_CONFIG = {
  github: {
    icon: Github,
    hoverClass: 'hover:border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white',
    iconColor: 'text-[#8B5CF6] group-hover:text-white',
  },
  linkedin: {
    icon: Linkedin,
    hoverClass: 'hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white',
    iconColor: 'text-[#0A66C2] group-hover:text-white',
  },
  leetcode: {
    icon: Code2,
    hoverClass: 'hover:border-[#F59E0B] hover:bg-[#F59E0B] hover:text-white',
    iconColor: 'text-[#F59E0B] group-hover:text-white',
  },
  email: {
    icon: Mail,
    hoverClass: 'hover:border-[#10B981] hover:bg-[#10B981] hover:text-white',
    iconColor: 'text-[#10B981] group-hover:text-white',
  },
};

function useIstClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime(new Date().toLocaleTimeString());
      }
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

export function ContactFooter() {
  const istTime = useIstClock();
  const { preference, togglePreference, isCoarsePointer } = useCursorMode();
  const { theme, toggleTheme } = useTheme();
  const [splashKey, setSplashKey] = useState(0);
  const isDark = theme === 'dark';

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setSplashKey((k) => k + 1);
    toggleTheme(e);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] pt-20 pb-10 sm:pt-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="glass-surface relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-16 h-72 w-72 rounded-full bg-[#06B6D4]/20 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#8B5CF6] via-[#06B6D4] via-[#10B981] to-[#FB7185]"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text-primary)]">
                Let&apos;s build something{' '}
                <span className="bg-gradient-to-r from-[#7C3AED] via-[#06B6D4] to-[#FB7185] bg-clip-text text-transparent">
                  fast, intelligent, and durable.
                </span>
              </h2>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-muted)]">
                <span className="font-mono-tech inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                  {PROFILE.location}
                </span>
                <span className="font-mono-tech inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                  IST {istTime || '--:--:--'}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <div className="relative inline-flex">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#06B6D4] to-[#10B981] opacity-40 blur-md"
                  />
                  <HoldToCopyButton value={PROFILE.email} className="relative z-10" />
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="editorial-link font-mono-tech text-xs font-medium"
                >
                  Open mail client ↗
                </a>
              </div>
              {/* Privacy note: Optional phone number placeholder kept commented out in src/data/profile.ts */}
            </div>

            {/* Clean Magnetic Social Links */}
            <div className="flex flex-wrap gap-2.5 lg:flex-col lg:min-w-[180px]">
              {SOCIAL_LINKS.map((link) => {
                const cfg = SOCIAL_CONFIG[link.id];
                const Icon = cfg.icon;
                const isExternal = link.href.startsWith('http');
                return (
                  <MagneticButton
                    key={link.id}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    tooltip={link.tooltip}
                    strength={0.28}
                    className={`group inline-flex min-w-[168px] items-center justify-between gap-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] px-4 py-2.5 text-sm text-[var(--text-primary)] shadow-sm transition-all duration-300 ${cfg.hoverClass}`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className={`h-4 w-4 transition-colors ${cfg.iconColor}`} />
                      <span className="font-heading font-medium">{link.label}</span>
                    </span>
                    <span className="font-mono-tech text-[10px] opacity-70">↗</span>
                  </MagneticButton>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Minimal Footer Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 sm:flex-row">
          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              data-cursor="pill"
              onClick={handleThemeClick}
              whileTap={{ scale: 0.86 }}
              animate={splashKey > 0 ? { scale: [0.86, 1.07, 1] } : { scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className="relative font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] px-3.5 py-1.5 text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)]"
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
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-[#FBBF24]" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#7C3AED]" />
              )}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </motion.button>

            {!isCoarsePointer && (
              <button
                type="button"
                data-cursor="pill"
                onClick={togglePreference}
                aria-label={`Cursor mode toggle. Currently ${preference === 'studio' ? 'Studio' : 'Minimal'}.`}
                className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] px-3.5 py-1.5 text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)]"
              >
                {preference === 'studio' ? (
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-violet)]" />
                ) : (
                  <MousePointer2 className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                )}
                <span>Cursor: {preference === 'studio' ? 'Studio' : 'Minimal'}</span>
              </button>
            )}

            <MagneticButton
              onClick={scrollToTop}
              ariaLabel="Back to top"
              strength={0.35}
              className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)] px-4 py-1.5 text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
