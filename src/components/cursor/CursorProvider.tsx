import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useMotionValue } from 'framer-motion';
import {
  CursorContext,
  type CursorPreference,
  type CursorVisualState,
} from './useCursorMode';

const STORAGE_KEY = 'ku-portfolio-cursor-mode';

const DEFAULT_VISUAL: CursorVisualState = {
  variant: 'default',
  label: '',
  tooltip: '',
  snapBounds: null,
};

export function CursorProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<CursorPreference>(() => {
    if (typeof window === 'undefined') return 'studio';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'minimal' ? 'minimal' : 'studio';
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isCoarsePointer, setIsCoarsePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  });

  const [visual, setVisualState] = useState<CursorVisualState>(DEFAULT_VISUAL);
  const [burstEvents, setBurstEvents] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const burstIdRef = useRef(0);

  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);

  useEffect(() => {
    const rmQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');

    const onRmChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    const onCoarseChange = (e: MediaQueryListEvent) => setIsCoarsePointer(e.matches);

    rmQuery.addEventListener('change', onRmChange);
    coarseQuery.addEventListener('change', onCoarseChange);
    return () => {
      rmQuery.removeEventListener('change', onRmChange);
      coarseQuery.removeEventListener('change', onCoarseChange);
    };
  }, []);

  const isEnhancedActive =
    preference === 'studio' && !prefersReducedMotion && !isCoarsePointer;

  useEffect(() => {
    const root = document.documentElement;
    if (isEnhancedActive) {
      root.classList.add('studio-cursor-active');
    } else {
      root.classList.remove('studio-cursor-active');
    }
    return () => {
      root.classList.remove('studio-cursor-active');
    };
  }, [isEnhancedActive]);

  const setPreference = useCallback((pref: CursorPreference) => {
    setPreferenceState(pref);
    try {
      window.localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // Ignore storage access errors
    }
    if (pref === 'minimal') {
      setVisualState(DEFAULT_VISUAL);
    }
  }, []);

  const togglePreference = useCallback(() => {
    setPreference(preference === 'studio' ? 'minimal' : 'studio');
  }, [preference, setPreference]);

  const setVisual = useCallback((next: Partial<CursorVisualState>) => {
    setVisualState((prev) => ({ ...prev, ...next }));
  }, []);

  const resetVisual = useCallback(() => {
    setVisualState(DEFAULT_VISUAL);
  }, []);

  const triggerBurst = useCallback(
    (x: number, y: number) => {
      if (prefersReducedMotion) return;
      const id = ++burstIdRef.current;
      setBurstEvents((prev) => [...prev.slice(-2), { id, x, y }]);
      window.setTimeout(() => {
        setBurstEvents((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    },
    [prefersReducedMotion]
  );

  // Zero-re-render pointer tracking + declarative data-cursor attribute resolution
  useEffect(() => {
    if (!isEnhancedActive) return;

    let currentTargetKey = '';

    const resolveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        if (currentTargetKey !== 'default') {
          currentTargetKey = 'default';
          setVisualState(DEFAULT_VISUAL);
        }
        return;
      }

      // Check compact pill controls (e.g., FIRE / SMOKE) — outlines cleanly without obscuring text
      const pillEl = target.closest<HTMLElement>('[data-cursor="pill"]');
      if (pillEl) {
        const rect = pillEl.getBoundingClientRect();
        const key = `pill:${Math.round(rect.left)}:${Math.round(rect.top)}:${Math.round(rect.width)}`;
        if (currentTargetKey !== key) {
          currentTargetKey = key;
          setVisualState({
            variant: 'pill',
            label: '',
            tooltip: pillEl.dataset.cursorTooltip || '',
            snapBounds: {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
              width: rect.width + 6,
              height: rect.height + 6,
              borderRadius: 999,
            },
          });
        }
        return;
      }

      // Check crosshair zone first
      const crosshairEl = target.closest<HTMLElement>('[data-cursor="crosshair"]');
      if (crosshairEl) {
        if (currentTargetKey !== 'crosshair') {
          currentTargetKey = 'crosshair';
          setVisualState({
            variant: 'crosshair',
            label: '',
            tooltip: '',
            snapBounds: null,
          });
        }
        return;
      }

      // Check magnifier zone
      const magEl = target.closest<HTMLElement>('[data-cursor="magnifier"]');
      if (magEl) {
        if (currentTargetKey !== 'magnifier') {
          currentTargetKey = 'magnifier';
          setVisualState({
            variant: 'magnifier',
            label: magEl.dataset.cursorLabel || 'INSPECT',
            tooltip: '',
            snapBounds: null,
          });
        }
        return;
      }

      // Check invert circle (strictly Hero display name)
      const invertEl = target.closest<HTMLElement>('[data-cursor="invert"]');
      if (invertEl) {
        if (currentTargetKey !== 'invert') {
          currentTargetKey = 'invert';
          setVisualState({
            variant: 'invert',
            label: '',
            tooltip: '',
            snapBounds: null,
          });
        }
        return;
      }

      // Check snap-to-button targets
      const snapEl = target.closest<HTMLElement>('[data-cursor="snap"]');
      if (snapEl) {
        const rect = snapEl.getBoundingClientRect();
        const computedRadius = parseFloat(getComputedStyle(snapEl).borderRadius) || 999;
        const key = `snap:${Math.round(rect.left)}:${Math.round(rect.top)}:${Math.round(rect.width)}`;
        if (currentTargetKey !== key) {
          currentTargetKey = key;
          setVisualState({
            variant: 'snap',
            label: '',
            tooltip: snapEl.dataset.cursorTooltip || '',
            snapBounds: {
              x: rect.left + rect.width / 2,
              y: rect.top + rect.height / 2,
              width: rect.width + 8,
              height: rect.height + 8,
              borderRadius: Math.min(computedRadius + 4, 999),
            },
          });
        }
        return;
      }

      // Check label pill (Featured Bento cards)
      const labelEl = target.closest<HTMLElement>('[data-cursor-label]');
      if (labelEl) {
        const lbl = labelEl.dataset.cursorLabel || '';
        const key = `label:${lbl}`;
        if (currentTargetKey !== key) {
          currentTargetKey = key;
          setVisualState({
            variant: 'label',
            label: lbl,
            tooltip: '',
            snapBounds: null,
          });
        }
        return;
      }

      // Check tooltip pill (tech icons / metric chips)
      const tooltipEl = target.closest<HTMLElement>('[data-cursor-tooltip]');
      if (tooltipEl) {
        const tip = tooltipEl.dataset.cursorTooltip || '';
        const key = `tip:${tip}`;
        if (currentTargetKey !== key) {
          currentTargetKey = key;
          setVisualState({
            variant: 'link',
            label: '',
            tooltip: tip,
            snapBounds: null,
          });
        }
        return;
      }

      // Check links / buttons for subtle hover grow
      const linkEl = target.closest<HTMLElement>('a, button, [data-cursor="link"]');
      if (linkEl) {
        if (currentTargetKey !== 'link') {
          currentTargetKey = 'link';
          setVisualState({
            variant: 'link',
            label: '',
            tooltip: '',
            snapBounds: null,
          });
        }
        return;
      }

      // Check text selection areas
      const textEl = target.closest<HTMLElement>(
        'p, code, pre, input, textarea, [data-cursor="text"]'
      );
      if (textEl) {
        if (currentTargetKey !== 'text') {
          currentTargetKey = 'text';
          setVisualState({
            variant: 'text',
            label: '',
            tooltip: '',
            snapBounds: null,
          });
        }
        return;
      }

      if (currentTargetKey !== 'default') {
        currentTargetKey = 'default';
        setVisualState(DEFAULT_VISUAL);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      resolveTarget(e.target);
    };

    const onPointerLeave = () => {
      currentTargetKey = 'hidden';
      setVisualState({ ...DEFAULT_VISUAL, variant: 'hidden' });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [isEnhancedActive, pointerX, pointerY]);

  const value = useMemo(
    () => ({
      preference,
      setPreference,
      togglePreference,
      isEnhancedActive,
      prefersReducedMotion,
      isCoarsePointer,
      pointerX,
      pointerY,
      visual,
      setVisual,
      resetVisual,
      triggerBurst,
      burstEvents,
    }),
    [
      preference,
      setPreference,
      togglePreference,
      isEnhancedActive,
      prefersReducedMotion,
      isCoarsePointer,
      pointerX,
      pointerY,
      visual,
      setVisual,
      resetVisual,
      triggerBurst,
      burstEvents,
    ]
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}
