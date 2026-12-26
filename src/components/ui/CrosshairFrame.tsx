import { useRef, useState } from 'react';
import { Flame, Cloud } from 'lucide-react';

export type DetectionMode = 'FIRE' | 'SMOKE';

interface CrosshairFrameProps {
  mode: DetectionMode;
  onModeChange: (mode: DetectionMode) => void;
}

/**
 * Expressive stylized YOLOv8 preview scene with reactive FIRE / SMOKE mood colors,
 * layered embers/flames or atmospheric smoke plumes, clean corner brackets, and
 * pure pixel (X, Y) crosshair coordinate tracking (zero fake ML confidence stats).
 */
export function CrosshairFrame({ mode, onModeChange }: CrosshairFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 320, y: 240, pctX: 50, pctY: 50, inside: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const relX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const relY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    setCoords({
      x: Math.round((relX / rect.width) * 640),
      y: Math.round((relY / rect.height) * 480),
      pctX: (relX / rect.width) * 100,
      pctY: (relY / rect.height) * 100,
      inside: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, inside: false }));
  };

  const pad = (n: number) => String(n).padStart(4, '0');
  const isFire = mode === 'FIRE';

  const boxStyle = isFire
    ? { left: '24%', top: '20%', width: '52%', height: '60%' }
    : { left: '20%', top: '18%', width: '60%', height: '62%' };

  const accentColor = isFire ? '#F97316' : '#0EA5E9';

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Compact segmented toggle (non-obscuring pill cursor outline) */}
      <div className="flex items-center justify-end">
        <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-solid)]/90 p-1 shadow-sm">
          <button
            type="button"
            data-cursor="pill"
            onClick={() => onModeChange('FIRE')}
            className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] transition-all duration-300 ${
              isFire
                ? 'bg-gradient-to-r from-[#F97316] to-[#EF4444] text-white shadow-[0_6px_18px_-6px_rgba(249,115,22,0.7)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            FIRE
          </button>
          <button
            type="button"
            data-cursor="pill"
            onClick={() => onModeChange('SMOKE')}
            className={`font-mono-tech inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.06em] transition-all duration-300 ${
              !isFire
                ? 'bg-gradient-to-r from-[#0EA5E9] to-[#6366F1] text-white shadow-[0_6px_18px_-6px_rgba(14,165,233,0.7)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            SMOKE
          </button>
        </div>
      </div>

      {/* Interactive Crosshair viewport */}
      <div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-cursor="crosshair"
        className={`relative min-h-[300px] w-full flex-1 overflow-hidden rounded-2xl border transition-all duration-500 sm:min-h-[340px] ${
          isFire
            ? 'border-[#F97316]/35 bg-gradient-to-b from-[#1A0D0A] via-[#27100A] to-[#0E0908]'
            : 'border-[#0EA5E9]/35 bg-gradient-to-b from-[#0A1322] via-[#101C36] to-[#080D18]'
        }`}
      >
        {/* Subtle grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: isFire
              ? 'linear-gradient(to right, rgba(251,146,60,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,146,60,0.12) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(56,189,248,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Expressive stylized scene */}
        {isFire ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {/* Warm thermal glow layers */}
            <div className="absolute h-60 w-60 rounded-full bg-[#EF4444]/30 blur-[70px]" />
            <div className="absolute translate-y-6 h-44 w-44 rounded-full bg-[#F59E0B]/35 blur-[55px]" />

            {/* Stylized layered SVG flame silhouette + embers */}
            <svg viewBox="0 0 200 220" className="animate-flame-sway relative z-10 h-52 w-48 drop-shadow-[0_0_32px_rgba(249,115,22,0.55)]">
              <defs>
                <linearGradient id="flameOuter" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#DC2626" />
                  <stop offset="55%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
                <linearGradient id="flameInner" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="65%" stopColor="#FDE047" />
                  <stop offset="100%" stopColor="#FEF9C3" />
                </linearGradient>
              </defs>
              {/* Outer flame */}
              <path
                d="M100 18 C118 52, 158 76, 154 132 C151 174, 128 202, 100 202 C68 202, 44 176, 46 130 C48 92, 72 72, 74 48 C82 60, 88 64, 92 66 C88 46, 94 30, 100 18 Z"
                fill="url(#flameOuter)"
                opacity="0.95"
              />
              {/* Inner core */}
              <path
                d="M102 82 C114 102, 134 118, 132 150 C130 176, 117 192, 100 192 C82 192, 68 176, 70 148 C72 126, 86 112, 92 98 C96 104, 100 104, 102 82 Z"
                fill="url(#flameInner)"
              />
              {/* Floating ember dots */}
              <circle cx="66" cy="54" r="3" fill="#FDE047" opacity="0.85" />
              <circle cx="142" cy="48" r="2.5" fill="#FB923C" opacity="0.9" />
              <circle cx="128" cy="24" r="2" fill="#FEF08A" opacity="0.7" />
              <circle cx="52" cy="96" r="2" fill="#FDBA74" opacity="0.75" />
              <circle cx="154" cy="90" r="2.5" fill="#F97316" opacity="0.8" />
            </svg>
          </div>
        ) : (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {/* Cool atmospheric indigo/sky haze */}
            <div className="absolute h-64 w-64 rounded-full bg-[#6366F1]/30 blur-[75px]" />
            <div className="absolute -translate-x-10 -translate-y-6 h-48 w-48 rounded-full bg-[#0EA5E9]/30 blur-[60px]" />

            {/* Stylized drifting smoke plume layers */}
            <div className="animate-plume-drift relative z-10 h-52 w-60">
              <div className="absolute bottom-2 left-1/2 h-24 w-28 -translate-x-1/2 rounded-full bg-gradient-to-t from-[#38BDF8]/55 via-[#818CF8]/45 to-[#E0F2FE]/60 blur-[14px]" />
              <div className="absolute bottom-14 left-12 h-28 w-28 rounded-full bg-gradient-to-tr from-[#6366F1]/50 via-[#CBD5E1]/50 to-[#F1F5F9]/65 blur-[16px]" />
              <div className="absolute right-8 bottom-18 h-32 w-32 rounded-full bg-gradient-to-tl from-[#0EA5E9]/45 via-[#CBD5E1]/55 to-[#FFFFFF]/70 blur-[18px]" />
              <div className="absolute top-2 left-1/2 h-24 w-36 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#E0F2FE]/55 to-[#93C5FD]/25 blur-[22px]" />
            </div>
          </div>
        )}

        {/* Corner-bracket detection bounding box */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 rounded-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            ...boxStyle,
            border: `1.5px solid ${accentColor}`,
            boxShadow: `0 0 28px ${isFire ? 'rgba(249,115,22,0.28)' : 'rgba(14,165,233,0.28)'}`,
          }}
        >
          <span
            className="absolute -top-0.5 -left-0.5 h-3.5 w-3.5 border-t-2 border-l-2"
            style={{ borderColor: isFire ? '#FDE047' : '#7DD3FC' }}
          />
          <span
            className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 border-t-2 border-r-2"
            style={{ borderColor: isFire ? '#FDE047' : '#7DD3FC' }}
          />
          <span
            className="absolute -bottom-0.5 -left-0.5 h-3.5 w-3.5 border-b-2 border-l-2"
            style={{ borderColor: isFire ? '#FDE047' : '#7DD3FC' }}
          />
          <span
            className="absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 border-r-2 border-b-2"
            style={{ borderColor: isFire ? '#FDE047' : '#7DD3FC' }}
          />
        </div>

        {/* Hairline Crosshair Rules */}
        {coords.inside && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 z-20 h-px bg-[#34D399]/55"
              style={{ top: `${coords.pctY}%` }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 w-px bg-[#34D399]/55"
              style={{ left: `${coords.pctX}%` }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#34D399]"
              style={{ left: `${coords.pctX}%`, top: `${coords.pctY}%` }}
            />
          </>
        )}

        {/* Tiny sleek pixel coordinate readout (pure (X, Y) — zero fake ML confidence stats) */}
        <div className="font-mono-tech pointer-events-none absolute right-3 bottom-3 z-20 rounded-md border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] tracking-[0.06em] text-white/90 backdrop-blur-md">
          X:{pad(coords.x)} Y:{pad(coords.y)}
        </div>
      </div>

      <p className="font-mono-tech text-[10.5px] text-[var(--text-muted)]">Simulated preview</p>
    </div>
  );
}
