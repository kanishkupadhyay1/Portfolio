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
const RIPPLE_DURATION_MS = 620;
const ECHO_DURATION_MS = 620;
const ECHO_DELAY_MS = 80;
const WATER_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
// Fixed GPU-friendly texture box scaled via scale3d (avoids 3800×3800px RGBA allocation!)
const RING_BASE_SIZE = 1024;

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
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

function createWaterOverlayNodes(x: number, y: number, nextTheme: ThemeMode) {
  const half = RING_BASE_SIZE / 2;
  const left = x - half;
  const top = y - half;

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
  crest.style.width = `${RING_BASE_SIZE}px`;
  crest.style.height = `${RING_BASE_SIZE}px`;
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
  echo.style.width = `${RING_BASE_SIZE}px`;
  echo.style.height = `${RING_BASE_SIZE}px`;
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
      const endScale = (maxRadius * 2) / RING_BASE_SIZE;

      if (typeof doc.startViewTransition !== 'function') {
        applyThemeToDom(next);
        setThemeState(next);
        const overlay = createWaterOverlayNodes(x, y, next);
        const crest = overlay.querySelector<HTMLElement>('.theme-water-crest');
        const echo = overlay.querySelector<HTMLElement>('.theme-water-echo');
        document.body.appendChild(overlay);
        crest?.animate(
          [
            { transform: 'scale3d(0.02, 0.02, 1)', opacity: 0.92 },
            { transform: `scale3d(${endScale}, ${endScale}, 1)`, opacity: 0 },
          ],
          { duration: 480, easing: WATER_EASING, fill: 'forwards' }
        );
        const echoAnim = echo?.animate(
          [
            { transform: 'scale3d(0.02, 0.02, 1)', opacity: 0.45 },
            { transform: `scale3d(${endScale * 0.9}, ${endScale * 0.9}, 1)`, opacity: 0 },
          ],
          { duration: 480, delay: 60, easing: WATER_EASING, fill: 'forwards' }
        );
        const cleanup = () => overlay.remove();
        if (echoAnim) echoAnim.onfinish = cleanup;
        else window.setTimeout(cleanup, 560);
        return;
      }

      if (activeTransitionRef.current) {
        try {
          activeTransitionRef.current.skipTransition();
        } catch {
          // Ignore already finished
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
        flushSync(() => {
          applyThemeToDom(next);
          setThemeState(next);
        });
        myOverlay = createWaterOverlayNodes(x, y, next);
        document.body.appendChild(myOverlay);
        activeOverlayRef.current = myOverlay;
      });

      activeTransitionRef.current = transition;

      transition.ready
        .then(() => {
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

          root.animate(
            {
              transform: ['scale3d(0.02, 0.02, 1)', `scale3d(${endScale}, ${endScale}, 1)`],
              opacity: [0.95, 0.85, 0.65, 0],
            },
            {
              duration: RIPPLE_DURATION_MS,
              easing: WATER_EASING,
              pseudoElement: '::view-transition-new(theme-water-crest)',
              fill: 'forwards',
            }
          );

          root.animate(
            {
              transform: ['scale3d(0.02, 0.02, 1)', `scale3d(${endScale * 0.92}, ${endScale * 0.92}, 1)`],
              opacity: [0, 0.46, 0.3, 0],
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
          // Ignore aborted ready promise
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
