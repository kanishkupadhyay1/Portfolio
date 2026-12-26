import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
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

  // Plain mutable refs — zero React re-renders and zero Framer spring overhead per pointermove
  const pointerPosRef = useRef({ x: -200, y: -200, active: false });
  const pointerListenersRef = useRef<Set<() => void>>(new Set());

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
    return () => root.classList.remove('studio-cursor-active');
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
      setBurstEvents((prev) => [...prev.slice(-1), { id, x, y }]);
      window.setTimeout(() => {
        setBurstEvents((prev) => prev.filter((item) => item.id !== id));
      }, 600);
    },
    [prefersReducedMotion]
  );

  const subscribePointer = useCallback((fn: () => void) => {
    pointerListenersRef.current.add(fn);
    return () => {
      pointerListenersRef.current.delete(fn);
    };
  }, []);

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

      if (target.closest('[data-cursor="crosshair"]')) {
        if (currentTargetKey !== 'crosshair') {
          currentTargetKey = 'crosshair';
          setVisualState({ variant: 'crosshair', label: '', tooltip: '', snapBounds: null });
        }
        return;
      }

      const magEl = target.closest<HTMLElement>('[data-cursor="magnifier"]');
      if (magEl) {
        if (currentTargetKey !== 'magnifier') {
          currentTargetKey = 'magnifier';
          setVisualState({
            variant: 'magnifier',
            label: magEl.dataset.cursorLabel || 'ZOOM',
            tooltip: '',
            snapBounds: null,
          });
        }
        return;
      }

      if (target.closest('[data-cursor="invert"]')) {
        if (currentTargetKey !== 'invert') {
          currentTargetKey = 'invert';
          setVisualState({ variant: 'invert', label: '', tooltip: '', snapBounds: null });
        }
        return;
      }

      const snapEl = target.closest<HTMLElement>('[data-cursor="snap"]');
      if (snapEl) {
        const rect = snapEl.getBoundingClientRect();
        const radius = parseFloat(getComputedStyle(snapEl).borderRadius) || 999;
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
              borderRadius: Math.min(radius + 4, 999),
            },
          });
        }
        return;
      }

      const labelEl = target.closest<HTMLElement>('[data-cursor-label]');
      if (labelEl) {
        const lbl = labelEl.dataset.cursorLabel || '';
        const key = `label:${lbl}`;
        if (currentTargetKey !== key) {
          currentTargetKey = key;
          setVisualState({ variant: 'label', label: lbl, tooltip: '', snapBounds: null });
        }
        return;
      }

      const tooltipEl = target.closest<HTMLElement>('[data-cursor-tooltip]');
      if (tooltipEl) {
        const tip = tooltipEl.dataset.cursorTooltip || '';
        const key = `tip:${tip}`;
        if (currentTargetKey !== key) {
          currentTargetKey = key;
          setVisualState({ variant: 'link', label: '', tooltip: tip, snapBounds: null });
        }
        return;
      }

      if (target.closest('a, button, [data-cursor="link"]')) {
        if (currentTargetKey !== 'link') {
          currentTargetKey = 'link';
          setVisualState({ variant: 'link', label: '', tooltip: '', snapBounds: null });
        }
        return;
      }

      if (target.closest('p, code, pre, input, textarea, [data-cursor="text"]')) {
        if (currentTargetKey !== 'text') {
          currentTargetKey = 'text';
          setVisualState({ variant: 'text', label: '', tooltip: '', snapBounds: null });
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
      pointerPosRef.current.x = e.clientX;
      pointerPosRef.current.y = e.clientY;
      pointerPosRef.current.active = true;
      pointerListenersRef.current.forEach((fn) => fn());
      resolveTarget(e.target);
    };

    const onPointerLeave = () => {
      pointerPosRef.current.active = false;
      pointerListenersRef.current.forEach((fn) => fn());
      currentTargetKey = 'hidden';
      setVisualState({ ...DEFAULT_VISUAL, variant: 'hidden' });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [isEnhancedActive]);

  const value = useMemo(
    () => ({
      preference,
      setPreference,
      togglePreference,
      isEnhancedActive,
      prefersReducedMotion,
      isCoarsePointer,
      pointerPosRef,
      subscribePointer,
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
      subscribePointer,
      visual,
      setVisual,
      resetVisual,
      triggerBurst,
      burstEvents,
    ]
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}
