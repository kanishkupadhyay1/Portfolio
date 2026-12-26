import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';

export type ThemeMode = 'dark' | 'light';

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: (event?: ReactMouseEvent<HTMLButtonElement>) => void;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
}

type DocumentWithVT = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

const STORAGE_KEY = 'ku-portfolio-theme';
const RIPPLE_DURATION_MS = 740;
const ECHO_DURATION_MS = 720;
const ECHO_DELAY_MS = 90;
const WATER_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyThemeToDom(next: ThemeMode) {
  const root = document.documentElement;
  root.setAttribute('data-theme', next);
  if (next === 'dark') {
    root.classList.add('dark');
    root.classList.remove('light');
  } else {
    root.classList.add('light');
    root.classList.remove('dark');
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'dark' ? '#0B0D17' : '#FAF7F2');
  }
}

function getOriginCoords(event?: ReactMouseEvent<HTMLButtonElement>) {
  if (event && (event.clientX !== 0 || event.clientY !== 0)) {
    return { x: event.clientX, y: event.clientY };
  }
  if (event?.currentTarget) {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  return {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  };
}

function createWaterOverlayNodes(x: number, y: number, maxRadius: number, nextTheme: ThemeMode) {
  const diameter = Math.ceil(maxRadius * 2);
  const left = x - maxRadius;
  const top = y - maxRadius;

  const wrapper = document.createElement('div');
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.style.position = 'fixed';
  wrapper.style.inset = '0';
  wrapper.style.pointerEvents = 'none';
  wrapper.style.zIndex = '9999';
  wrapper.style.overflow = 'hidden';

  const crest = document.createElement('div');
  crest.className = 'theme-water-crest';
  crest.style.position = 'fixed';
  crest.style.left = `${left}px`;
  crest.style.top = `${top}px`;
  crest.style.width = `${diameter}px`;
  crest.style.height = `${diameter}px`;
  crest.style.borderRadius = '9999px';
  crest.style.pointerEvents = 'none';
  crest.style.transformOrigin = 'center center';
  crest.style.background =
    nextTheme === 'dark'
      ? 'radial-gradient(circle, transparent 0%, transparent 91%, rgba(34,211,238,0.42) 94.5%, rgba(139,92,246,0.34) 97%, rgba(255,255,255,0.68) 99%, transparent 100%)'
      : 'radial-gradient(circle, transparent 0%, transparent 91%, rgba(251,191,36,0.38) 94.5%, rgba(251,113,133,0.28) 97%, rgba(255,255,255,0.78) 99%, transparent 100%)';

  const echo = document.createElement('div');
  echo.className = 'theme-water-echo';
  echo.style.position = 'fixed';
  echo.style.left = `${left}px`;
  echo.style.top = `${top}px`;
  echo.style.width = `${diameter}px`;
  echo.style.height = `${diameter}px`;
  echo.style.borderRadius = '9999px';
  echo.style.pointerEvents = 'none';
  echo.style.transformOrigin = 'center center';
  echo.style.background =
    nextTheme === 'dark'
      ? 'radial-gradient(circle, transparent 0%, transparent 93.5%, rgba(34,211,238,0.28) 96.5%, rgba(255,255,255,0.4) 98.4%, transparent 100%)'
      : 'radial-gradient(circle, transparent 0%, transparent 93.5%, rgba(251,113,133,0.26) 96.5%, rgba(255,255,255,0.46) 98.4%, transparent 100%)';

  wrapper.appendChild(crest);
  wrapper.appendChild(echo);
  return wrapper;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const activeTransitionRef = useRef<ViewTransitionLike | null>(null);
  const activeOverlayRef = useRef<HTMLDivElement | null>(null);

  // Sync initial attribute/class on mount
  useEffect(() => {
    applyThemeToDom(theme);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const setTheme = useCallback((next: ThemeMode) => {
    applyThemeToDom(next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(
    (event?: ReactMouseEvent<HTMLButtonElement>) => {
      const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as DocumentWithVT;

      if (prefersReduced) {
        activeTransitionRef.current?.skipTransition();
        activeOverlayRef.current?.remove();
        activeOverlayRef.current = null;
        document.documentElement.classList.remove('theme-ripple-active');
        applyThemeToDom(next);
        setThemeState(next);
        return;
      }

      const { x, y } = getOriginCoords(event);
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      // Graceful fallback when View Transitions API is unavailable
      if (typeof doc.startViewTransition !== 'function') {
        applyThemeToDom(next);
        setThemeState(next);

        const overlay = createWaterOverlayNodes(x, y, maxRadius, next);
        const crest = overlay.querySelector<HTMLElement>('.theme-water-crest');
        const echo = overlay.querySelector<HTMLElement>('.theme-water-echo');
        document.body.appendChild(overlay);

        crest?.animate(
          [
            { transform: 'scale(0.01)', opacity: 0.92 },
            { transform: 'scale(1)', opacity: 0 },
          ],
          { duration: 520, easing: WATER_EASING, fill: 'forwards' }
        );
        const echoAnim = echo?.animate(
          [
            { transform: 'scale(0.01)', opacity: 0.45 },
            { transform: 'scale(0.9)', opacity: 0 },
          ],
          { duration: 520, delay: 70, easing: WATER_EASING, fill: 'forwards' }
        );
        const cleanup = () => overlay.remove();
        if (echoAnim) {
          echoAnim.onfinish = cleanup;
        } else {
          window.setTimeout(cleanup, 620);
        }
        return;
      }

      // Rapid-click safety: cancel any running ripple cleanly before starting the new one
      if (activeTransitionRef.current) {
        try {
          activeTransitionRef.current.skipTransition();
        } catch {
          // Ignore already-finished transition
        }
      }
      if (activeOverlayRef.current) {
        activeOverlayRef.current.remove();
        activeOverlayRef.current = null;
      }

      const root = document.documentElement;
      root.classList.add('theme-ripple-active');

      let myOverlay: HTMLDivElement | null = null;

      const transition = doc.startViewTransition(() => {
        // Synchronous DOM + React state + canvas redraw inside the captured new frame
        flushSync(() => {
          applyThemeToDom(next);
          setThemeState(next);
        });

        myOverlay = createWaterOverlayNodes(x, y, maxRadius, next);
        document.body.appendChild(myOverlay);
        activeOverlayRef.current = myOverlay;
      });

      activeTransitionRef.current = transition;

      transition.ready
        .then(() => {
          // Expanding live circular reveal of the incoming theme
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: RIPPLE_DURATION_MS,
              easing: WATER_EASING,
              pseudoElement: '::view-transition-new(root)',
              fill: 'forwards',
            }
          );

          // Leading glossy water-bubble meniscus crest
          root.animate(
            {
              transform: ['scale(0.01)', 'scale(1)'],
              opacity: [0.96, 0.88, 0.72, 0],
            },
            {
              duration: RIPPLE_DURATION_MS,
              easing: WATER_EASING,
              pseudoElement: '::view-transition-new(theme-water-crest)',
              fill: 'forwards',
            }
          );

          // Trailing secondary concentric echo ripple wave
          root.animate(
            {
              transform: ['scale(0.01)', 'scale(0.92)'],
              opacity: [0, 0.48, 0.32, 0],
            },
            {
              duration: ECHO_DURATION_MS,
              delay: ECHO_DELAY_MS,
              easing: WATER_EASING,
              pseudoElement: '::view-transition-new(theme-water-echo)',
              fill: 'forwards',
            }
          );
        })
        .catch(() => {
          // Ignore aborted transition ready promise
        });

      transition.finished.finally(() => {
        if (myOverlay) {
          myOverlay.remove();
          if (activeOverlayRef.current === myOverlay) {
            activeOverlayRef.current = null;
          }
        }
        if (activeTransitionRef.current === transition) {
          activeTransitionRef.current = null;
          root.classList.remove('theme-ripple-active');
        }
      });
    },
    [theme]
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
