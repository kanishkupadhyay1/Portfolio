import { motion, useTransform, type MotionValue } from 'framer-motion';
import { Bike, Check, Cloud, Flame, FileText, Radio } from 'lucide-react';

interface ProjectArtProps {
  projectId: string;
  depthX: MotionValue<number>;
  depthY: MotionValue<number>;
}

/**
 * Rich miniature product-UI mockups for all 8 Featured Project cards.
 * Zero bare boxes, zero fabricated currency/ML confidence numbers, sharp in both Light & Dark themes.
 */
export function ProjectArt({ projectId, depthX, depthY }: ProjectArtProps) {
  const farX = useTransform(depthX, [-0.5, 0.5], [-6, 6]);
  const farY = useTransform(depthY, [-0.5, 0.5], [-5, 5]);
  const midX = useTransform(depthX, [-0.5, 0.5], [-12, 12]);
  const midY = useTransform(depthY, [-0.5, 0.5], [-9, 9]);
  const frontX = useTransform(depthX, [-0.5, 0.5], [-18, 18]);
  const frontY = useTransform(depthY, [-0.5, 0.5], [-14, 14]);

  switch (projectId) {
    /* 1. FundSphere (VaultIQ) — Mini Fintech Dashboard Window + Card + Rising Area Chart + OCR Receipt */
    case 'fundsphere':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#0F766E] to-[#B45309] p-4 sm:p-6">
          <div className="pointer-events-none absolute -top-12 left-10 h-44 w-44 rounded-full bg-[#34D399]/35 blur-3xl" />
          <div className="pointer-events-none absolute -right-8 bottom-0 h-44 w-44 rounded-full bg-[#FBBF24]/30 blur-3xl" />

          {/* Mini Browser/App Chrome Window */}
          <motion.div
            style={{ x: farX, y: farY }}
            className="relative flex h-[204px] w-full max-w-[540px] flex-col overflow-hidden rounded-xl border border-white/25 bg-[#0B1220]/90 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            {/* App Chrome Bar */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-3.5 py-2">
              <span className="h-2 w-2 rounded-full bg-[#FB7185]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
              <div className="ml-2 h-3.5 flex-1 max-w-[180px] rounded-full bg-white/10 px-2.5">
                <div className="mt-1 h-1.5 w-20 rounded-full bg-white/30" />
              </div>
            </div>

            {/* Inner Dashboard Layout */}
            <div className="relative grid flex-1 grid-cols-12 gap-3 p-3.5">
              {/* Left metallic balance card */}
              <motion.div
                style={{ x: midX, y: midY }}
                className="col-span-5 flex flex-col justify-between rounded-lg border border-white/20 bg-gradient-to-br from-[#065F46] via-[#0F766E] to-[#1E293B] p-3 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="h-4 w-6 rounded-sm bg-gradient-to-br from-[#FDE68A] to-[#D97706]" />
                  <div className="flex -space-x-1.5">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#34D399]/85" />
                    <span className="h-3.5 w-3.5 rounded-full bg-[#FBBF24]/85" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-14 rounded-full bg-white/35" />
                  <div className="h-2.5 w-24 rounded-full bg-gradient-to-r from-white/80 to-white/30" />
                  <div className="h-1.5 w-16 rounded-full bg-[#6EE7B7]/60" />
                </div>
              </motion.div>

              {/* Center rising area chart */}
              <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                <div className="flex items-center justify-between">
                  <div className="h-1.5 w-14 rounded-full bg-white/40" />
                  <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                </div>
                <svg viewBox="0 0 200 72" className="h-20 w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="fs-chart-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34D399" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 58 C26 52, 42 36, 72 40 C102 44, 120 18, 150 22 C172 25, 184 10, 200 8 L200 72 L0 72 Z"
                    fill="url(#fs-chart-grad)"
                  />
                  <path
                    d="M0 58 C26 52, 42 36, 72 40 C102 44, 120 18, 150 22 C172 25, 184 10, 200 8"
                    fill="none"
                    stroke="#6EE7B7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="72" cy="40" r="3.5" fill="#FBBF24" />
                  <circle cx="150" cy="22" r="3.5" fill="#6EE7B7" />
                  <circle cx="200" cy="8" r="3.5" fill="#FFFFFF" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Floating OCR Receipt Card with sweeping laser beam */}
          <motion.div
            style={{ x: frontX, y: frontY, rotate: 5 }}
            className="absolute right-4 bottom-3 hidden h-32 w-24 flex-col justify-between overflow-hidden rounded-xl border border-white/40 bg-white/95 p-2.5 shadow-2xl sm:flex"
          >
            <div className="flex items-center gap-1.5 text-[#0F766E]">
              <FileText className="h-3 w-3" />
              <span className="font-mono-tech text-[8px] font-bold tracking-wider uppercase">
                OCR
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-slate-200" />
              <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
              <div className="h-1.5 w-3/5 rounded-full bg-emerald-300" />
              <div className="h-1.5 w-full rounded-full bg-slate-200" />
              <div className="h-1.5 w-2/3 rounded-full bg-amber-300" />
            </div>
            <div
              aria-hidden="true"
              className="animate-ocr-sweep pointer-events-none absolute inset-x-1 top-1/2 h-[2px] rounded-full bg-[#10B981] shadow-[0_0_12px_#10B981]"
            />
          </motion.div>
        </div>
      );

    /* 2. Fire & Smoke Detector — Live Detection Viewport Mockup */
    case 'firesmoke':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B120C] via-[#7C2D12] to-[#1E293B] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(251,146,60,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,146,60,0.35) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
          />

          <motion.div
            style={{ x: midX, y: midY }}
            className="relative flex h-[176px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#FB923C]/40 bg-[#120A09]/85 p-3 shadow-2xl"
          >
            {/* Subtle top bar */}
            <div className="flex items-center justify-between">
              <span className="font-mono-tech inline-flex items-center gap-1 rounded bg-[#F97316] px-1.5 py-0.5 text-[8px] font-bold text-white">
                <Flame className="h-2.5 w-2.5" /> FIRE
              </span>
              <span className="font-mono-tech inline-flex items-center gap-1 rounded border border-[#38BDF8]/50 bg-[#0EA5E9]/20 px-1.5 py-0.5 text-[8px] font-semibold text-[#7DD3FC]">
                <Cloud className="h-2.5 w-2.5" /> SMOKE
              </span>
            </div>

            {/* Center scene with bounding box brackets */}
            <div className="relative flex flex-1 items-center justify-center">
              <div className="animate-plume-drift absolute -top-2 right-6 h-16 w-16 rounded-full bg-gradient-to-tr from-[#38BDF8]/35 to-white/25 blur-xl" />
              <div className="relative flex h-20 w-28 items-center justify-center">
                <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#FDE047]" />
                <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#FDE047]" />
                <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#FDE047]" />
                <span className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-[#FDE047]" />
                <Flame
                  className="animate-flame-sway h-12 w-12 text-[#FB923C] drop-shadow-[0_0_20px_rgba(249,115,22,0.8)]"
                  fill="#F97316"
                />
              </div>
              {/* Subtle corner scan line */}
              <div
                aria-hidden="true"
                className="animate-ocr-sweep pointer-events-none absolute inset-x-4 top-1/2 h-px bg-[#FDE047]/65"
              />
            </div>

            {/* Mini operator control dots */}
            <div className="flex items-center justify-between border-t border-white/10 pt-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
                <span className="h-2 w-2 rounded-full bg-[#FB7185]" />
              </div>
              <div className="h-1.5 w-16 rounded-full bg-white/20" />
            </div>
          </motion.div>
        </div>
      );

    /* 3. EduAdapt — Adaptive Learning Workspace Mockup */
    case 'eduadapt':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#3B0764] via-[#4F46E5] to-[#0284C7] p-4">
          <motion.div
            style={{ x: farX, y: farY }}
            className="relative h-[170px] w-full overflow-hidden rounded-xl border border-white/25 bg-white/12 p-3.5 shadow-2xl backdrop-blur-md"
          >
            {/* Lesson top bar */}
            <div className="mb-3 flex items-center justify-between">
              <div className="h-2 w-20 rounded-full bg-white/75" />
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                <span className="h-2 w-2 rounded-full bg-[#C084FC]" />
              </div>
            </div>

            {/* Connected 3-node learning pathway arc */}
            <svg viewBox="0 0 240 54" className="w-full" aria-hidden="true">
              <path
                d="M28 38 Q 84 6, 120 28 T 212 18"
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <circle cx="28" cy="38" r="7" fill="#34D399" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="120" cy="28" r="8" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="212" cy="18" r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
            </svg>

            {/* Bottom lesson progress bars */}
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-32 rounded-full bg-white/35" />
              <div className="h-1.5 w-20 rounded-full bg-white/20" />
            </div>
          </motion.div>

          {/* Tilted floating quiz/flashcard tile */}
          <motion.div
            style={{ x: frontX, y: frontY, rotate: 6 }}
            whileHover={{ rotate: -2, scale: 1.05 }}
            className="absolute right-4 bottom-4 flex w-28 flex-col gap-2 rounded-xl border border-white/60 bg-white p-2.5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="h-2 w-10 rounded-full bg-[#7C3AED]" />
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-200" />
            <div className="h-1.5 w-3/4 rounded-full bg-slate-200" />
          </motion.div>
        </div>
      );

    /* 4. Solved IT! — Mini DSA Progress Dashboard with 7×4 Heatmap + Difficulty Bars */
    case 'solved-it':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0891B2] p-4">
          <motion.div
            style={{ x: midX, y: midY }}
            className="w-full overflow-hidden rounded-xl border border-white/25 bg-[#042F2E]/90 p-3.5 shadow-2xl backdrop-blur-md"
          >
            {/* Header + minimalist ring */}
            <div className="mb-3 flex items-center justify-between">
              <div className="space-y-1">
                <div className="h-2 w-16 rounded-full bg-white/75" />
                <div className="flex gap-1.5">
                  <span className="h-1.5 w-8 rounded-full bg-[#34D399]" />
                  <span className="h-1.5 w-6 rounded-full bg-[#FBBF24]" />
                  <span className="h-1.5 w-4 rounded-full bg-[#FB7185]" />
                </div>
              </div>
              <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3.5" />
                <circle
                  cx="18"
                  cy="18"
                  r="14"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="88"
                  strokeDashoffset="22"
                />
              </svg>
            </div>

            {/* 7×4 Activity Heatmap Grid */}
            <div className="grid grid-cols-7 gap-1.5">
              {[
                1, 2, 0, 3, 2, 1, 3,
                2, 3, 2, 1, 3, 2, 2,
                0, 2, 3, 3, 1, 3, 1,
                3, 1, 2, 3, 2, 0, 3,
              ].map((lvl, idx) => (
                <span
                  key={idx}
                  className="aspect-square rounded-[4px]"
                  style={{
                    backgroundColor:
                      lvl === 0
                        ? 'rgba(255,255,255,0.09)'
                        : lvl === 1
                          ? '#059669'
                          : lvl === 2
                            ? '#14B8A6'
                            : '#6EE7B7',
                    boxShadow: lvl === 3 ? '0 0 8px rgba(110,231,183,0.45)' : 'none',
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      );

    /* 5. SpeechHMM — Glossy Audio Waveform Studio + Connected HMM State Nodes */
    case 'speech-hmm':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#581C87] via-[#7E22CE] to-[#1D4ED8] p-4">
          <motion.div
            style={{ x: midX, y: midY }}
            className="flex h-[170px] w-full flex-col items-center justify-between rounded-xl border border-white/25 bg-[#0F1028]/80 p-4 shadow-2xl backdrop-blur-md"
          >
            <div className="flex w-full items-center justify-between">
              <div className="h-1.5 w-14 rounded-full bg-white/40" />
              <Radio className="h-3.5 w-3.5 text-[#E879F9]" />
            </div>

            {/* Rhythmic multi-bar equalizer waveform */}
            <div className="flex h-16 items-center gap-1.5">
              {[38, 66, 94, 52, 82, 100, 62, 88, 48, 72, 42].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [0.65, 1, 0.72] }}
                  transition={{
                    duration: 1.6 + (i % 4) * 0.25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.08,
                  }}
                  className="w-2 rounded-full bg-gradient-to-t from-[#E879F9] via-[#A78BFA] to-[#60A5FA]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            {/* 3 connected HMM state nodes + traveling pulse */}
            <div className="relative flex items-center gap-8">
              <div className="absolute inset-x-2 top-1/2 h-0.5 -translate-y-1/2 bg-white/25" />
              <span className="relative z-10 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#E879F9] shadow-[0_0_10px_#E879F9]" />
              <span className="relative z-10 h-4 w-4 rounded-full border-2 border-white bg-[#818CF8] shadow-[0_0_10px_#818CF8]" />
              <span className="relative z-10 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
            </div>
          </motion.div>
        </div>
      );

    /* 6. Bicycle Rental Demand — Forecasting Analytics Window */
    case 'bicycle-demand':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#14532D] via-[#0E7490] to-[#4D7C0F] p-4">
          <motion.div
            style={{ x: midX, y: midY }}
            className="relative flex h-[170px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/25 bg-[#082026]/85 p-3.5 shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BEF264]/40 bg-[#BEF264]/15 px-2.5 py-0.5 text-[9px] font-semibold text-[#D9F99D]">
                <Bike className="h-3 w-3" /> Forecast
              </span>
              <div className="h-1.5 w-12 rounded-full bg-white/30" />
            </div>

            <div className="relative flex-1 pt-2">
              <svg viewBox="0 0 240 90" className="h-full w-full" aria-hidden="true">
                {/* Subtle dotted grid */}
                <line x1="0" y1="25" x2="240" y2="25" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 4" />
                <line x1="0" y1="55" x2="240" y2="55" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 4" />
                {/* Dashed baseline */}
                <path
                  d="M0 68 C45 64, 80 54, 120 48 C165 40, 195 38, 240 32"
                  fill="none"
                  stroke="rgba(103,232,249,0.55)"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                />
                {/* Primary glowing demand wave */}
                <path
                  d="M0 74 C32 70, 48 22, 82 20 C114 18, 126 60, 158 50 C186 42, 200 10, 240 14"
                  fill="none"
                  stroke="#BEF264"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="82" cy="20" r="4" fill="#BEF264" />
                <circle cx="204" cy="14" r="4" fill="#67E8F9" />
              </svg>

              {/* Animated vertical tracking line */}
              <motion.div
                aria-hidden="true"
                animate={{ x: [20, 200, 20] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-1 left-0 w-px bg-[#BEF264]/50"
              />
            </div>
          </motion.div>
        </div>
      );

    /* 7. IoT Smart Parking — Angled Isometric Deck with 6 Bays, Car Silhouettes & Sensor Rings */
    case 'smart-parking':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0C4A6E] via-[#0F766E] to-[#B45309] p-4">
          <span
            aria-hidden="true"
            className="animate-radar-ping pointer-events-none absolute h-24 w-24 rounded-full border border-[#67E8F9]/60"
          />

          <motion.div
            style={{ x: midX, y: midY, rotate: -10, skewX: 12 }}
            className="relative z-10 grid grid-cols-3 gap-2 rounded-xl border border-white/25 bg-[#0B1220]/85 p-3 shadow-2xl"
          >
            {[
              { occupied: true },
              { occupied: false },
              { occupied: true },
              { occupied: false },
              { occupied: true },
              { occupied: false },
            ].map((bay, idx) => (
              <div
                key={idx}
                className={`relative flex h-11 w-14 flex-col items-center justify-center rounded-md border ${
                  bay.occupied
                    ? 'border-[#FB7185]/60 bg-[#FB7185]/18'
                    : 'border-[#34D399]/60 bg-[#34D399]/18'
                }`}
              >
                <span
                  className={`absolute top-1 right-1 h-1.5 w-1.5 rounded-full ${
                    bay.occupied ? 'bg-[#FB7185]' : 'animate-mint-pulse bg-[#34D399]'
                  }`}
                />
                {bay.occupied ? (
                  <div className="h-5 w-8 rounded-[4px] bg-gradient-to-r from-[#CBD5E1] to-[#94A3B8] shadow-sm" />
                ) : (
                  <span className="font-mono-tech text-[8px] font-bold text-[#6EE7B7]">P{idx + 1}</span>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      );

    /* 8. LeetCode Solutions — Mini Code Editor Window + 620+ Amber Glass Pill */
    case 'leetcode-archive':
    default:
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1C1917] via-[#78350F] to-[#D97706] p-4">
          <motion.div
            style={{ x: farX, y: farY }}
            className="w-full overflow-hidden rounded-xl border border-white/20 bg-[#0D1117]/95 shadow-2xl"
          >
            <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#FB7185]" />
              <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
              <span className="font-mono-tech ml-2 text-[9px] text-slate-400">Solution.java</span>
            </div>
            <pre className="font-mono-tech px-3.5 py-3 text-[9.5px] leading-[1.65] text-slate-300">
              <code>
                <span className="text-[#C084FC]">int</span>{' '}
                <span className="text-[#60A5FA]">solve</span>(
                <span className="text-[#C084FC]">int</span>[] nums) {'{\n'}
                {'  '}
                <span className="text-[#C084FC]">int</span> l = <span className="text-[#FBBF24]">0</span>, r = nums.length - <span className="text-[#FBBF24]">1</span>;{'\n'}
                {'  '}
                <span className="text-[#C084FC]">while</span> (l &lt; r) {'{\n'}
                {'    '}l++; r--;{'\n'}
                {'  }'} <span className="text-[#C084FC]">return</span> l;{'\n}'}
              </code>
            </pre>
          </motion.div>

          {/* Floating Amber Glass 620+ Pill */}
          <motion.div
            style={{ x: frontX, y: frontY, rotate: 5 }}
            className="absolute right-3 bottom-3 rounded-xl border border-[#FDE68A]/60 bg-gradient-to-br from-[#F59E0B] to-[#EA580C] px-3.5 py-1.5 shadow-[0_14px_28px_-10px_rgba(245,158,11,0.75)]"
          >
            <span className="font-mono-tech text-sm font-bold text-[#0F172A]">620+</span>
          </motion.div>
        </div>
      );
  }
}
