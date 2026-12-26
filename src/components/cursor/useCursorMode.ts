import { createContext, useContext, type MutableRefObject } from 'react';

export type CursorPreference = 'studio' | 'minimal';

export type CursorVariant =
  | 'default'
  | 'text'
  | 'link'
  | 'invert'
  | 'label'
  | 'snap'
  | 'pill'
  | 'crosshair'
  | 'magnifier'
  | 'hidden';

export interface SnapBounds {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
}

export interface CursorVisualState {
  variant: CursorVariant;
  label: string;
  tooltip: string;
  snapBounds: SnapBounds | null;
}

export interface CursorContextValue {
  preference: CursorPreference;
  setPreference: (pref: CursorPreference) => void;
  togglePreference: () => void;
  isEnhancedActive: boolean;
  prefersReducedMotion: boolean;
  isCoarsePointer: boolean;
  pointerPosRef: MutableRefObject<{ x: number; y: number; active: boolean }>;
  subscribePointer: (fn: () => void) => () => void;
  visual: CursorVisualState;
  setVisual: (next: Partial<CursorVisualState>) => void;
  resetVisual: () => void;
  triggerBurst: (x: number, y: number) => void;
  burstEvents: Array<{ id: number; x: number; y: number }>;
}

export const CursorContext = createContext<CursorContextValue | null>(null);

export function useCursorMode() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error('useCursorMode must be used within a CursorProvider');
  }
  return ctx;
}
