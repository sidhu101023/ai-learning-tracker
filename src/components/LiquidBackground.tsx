import type { FC } from 'react';

/**
 * Persistent deep-obsidian abstract background with flowing cyan, navy,
 * purple, and magenta aurora ribbons inspired by the reference aesthetic.
 */
export const LiquidBackground: FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030308]"
    >
      {/* Base deep navy-obsidian vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 95% 85% at 50% 45%, rgba(18, 16, 48, 0.65) 0%, rgba(6, 7, 18, 0.92) 58%, #020206 100%)',
        }}
      />

      {/* Left-to-top-left sweeping cyan / teal / electric-blue light ribbon */}
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="none"
        className="aurora-drift-slow absolute -inset-[8%] h-[116%] w-[116%] opacity-90"
      >
        <defs>
          <linearGradient id="ribbon-cyan" x1="0%" y1="100%" x2="85%" y2="0%">
            <stop offset="0%" stopColor="#14f1d9" stopOpacity="0.48" />
            <stop offset="28%" stopColor="#06b6d4" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#2563eb" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbon-cyan-edge" x1="20%" y1="100%" x2="65%" y2="15%">
            <stop offset="0%" stopColor="#5eead4" stopOpacity="0.72" />
            <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbon-magenta" x1="15%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
            <stop offset="32%" stopColor="#9333ea" stopOpacity="0.38" />
            <stop offset="68%" stopColor="#d946ef" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#4c1d95" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="ribbon-magenta-highlight" x1="25%" y1="0%" x2="95%" y2="65%">
            <stop offset="0%" stopColor="#c084fc" stopOpacity="0" />
            <stop offset="45%" stopColor="#e879f9" stopOpacity="0.42" />
            <stop offset="85%" stopColor="#a855f7" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
          </linearGradient>
          <filter id="aurora-blur-lg" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="52" />
          </filter>
          <filter id="aurora-blur-md" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
        </defs>

        {/* Broad cyan-navy wave */}
        <path
          d="M -120 1050 C 120 760, 290 540, 560 360 C 380 560, 260 790, 480 1080 Z"
          fill="url(#ribbon-cyan)"
          filter="url(#aurora-blur-lg)"
        />
        {/* Crisp luminous teal diagonal edge */}
        <path
          d="M 520 1040 C 350 750, 170 540, -60 360 L 10 330 C 240 520, 430 740, 610 1040 Z"
          fill="url(#ribbon-cyan-edge)"
          filter="url(#aurora-blur-md)"
        />

        {/* Flowing purple-magenta upper arc */}
        <path
          d="M 520 -80 C 760 150, 1140 240, 1680 300 L 1680 620 C 1180 520, 740 310, 420 -80 Z"
          fill="url(#ribbon-magenta)"
          filter="url(#aurora-blur-lg)"
        />
        {/* Highlight spine inside magenta wave */}
        <path
          d="M 640 -60 C 890 150, 1220 220, 1660 270 L 1660 350 C 1210 290, 860 200, 590 -60 Z"
          fill="url(#ribbon-magenta-highlight)"
          filter="url(#aurora-blur-md)"
        />
      </svg>

      {/* Deep ambient indigo & violet atmospheric blooms for glass refraction */}
      <div
        className="aurora-drift-reverse absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-55 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.42) 0%, rgba(14, 165, 233, 0.16) 52%, transparent 75%)',
        }}
      />
      <div
        className="aurora-drift-slow absolute right-[-6%] top-[18%] h-[540px] w-[560px] rounded-full opacity-55 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(192, 38, 211, 0.34) 0%, rgba(124, 58, 237, 0.22) 50%, transparent 76%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[38%] h-[420px] w-[520px] rounded-full opacity-40 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.24) 0%, rgba(168, 85, 247, 0.18) 52%, transparent 76%)',
        }}
      />
    </div>
  );
};
