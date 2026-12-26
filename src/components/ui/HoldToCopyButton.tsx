import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useCursorMode } from '../cursor/useCursorMode';

interface HoldToCopyButtonProps {
  value: string;
  className?: string;
}

const HOLD_DURATION_MS = 900;

export function HoldToCopyButton({ value, className = '' }: HoldToCopyButtonProps) {
  const { triggerBurst } = useCursorMode();
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isHolding, setIsHolding] = useState(false);

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const completedRef = useRef<boolean>(false);

  const performCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }

    setCopied(true);
    setProgress(1);
    setIsHolding(false);

    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      triggerBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }

    window.setTimeout(() => {
      setCopied(false);
      setProgress(0);
    }, 2400);
  }, [value, triggerBurst]);

  const stopHold = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsHolding(false);
    if (!completedRef.current) {
      setProgress(0);
    }
  }, []);

  const startHold = () => {
    if (copied) return;
    completedRef.current = false;
    setIsHolding(true);
    startTimeRef.current = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(1, elapsed / HOLD_DURATION_MS);
      setProgress(pct);

      if (pct >= 1) {
        completedRef.current = true;
        rafRef.current = null;
        void performCopy();
        return;
      }
      rafRef.current = window.requestAnimationFrame(step);
    };
    rafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <button
      ref={btnRef}
      type="button"
      data-cursor="snap"
      data-cursor-tooltip="Hold 0.9s to copy (or press Enter)"
      aria-label={`Copy email address ${value}. Hold to fill or press Enter for instant copy.`}
      onPointerDown={(e) => {
        if (e.button === 0) startHold();
      }}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onClick={(e) => {
        if (e.detail === 0 && !copied) {
          void performCopy();
        }
      }}
      style={{
        backgroundColor: 'var(--bg-surface-solid)',
        borderColor: 'var(--border-strong)',
      }}
      className={`group relative inline-flex max-w-full select-none items-center gap-2.5 overflow-hidden rounded-full border px-3.5 py-2.5 pr-4 text-left shadow-lg transition-transform duration-200 active:scale-[0.985] sm:gap-3.5 sm:px-5 sm:py-3 sm:pr-6 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-[#8B5CF6]/25 via-[#06B6D4]/20 to-[#10B981]/25"
        style={{
          width: `${progress * 100}%`,
          opacity: progress > 0 ? 1 : 0,
        }}
      />

      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center">
        <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="2"
          />
          <circle
            cx="18"
            cy="18"
            r={radius}
            fill="none"
            stroke={copied ? '#10B981' : '#8B5CF6'}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[var(--text-primary)]">
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#10B981]" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </span>
      </span>

      <span className="relative z-10 flex min-w-0 flex-col">
        <span className="font-mono-tech text-[9.5px] tracking-[0.1em] uppercase text-[var(--text-muted)] sm:text-[10px]">
          {copied ? 'Copied' : isHolding ? 'Keep holding…' : 'Hold to copy'}
        </span>
        <span className="font-mono-tech truncate text-[11.5px] font-medium text-[var(--text-primary)] sm:text-sm">
          {copied ? 'COPIED!' : value}
        </span>
      </span>
    </button>
  );
}
