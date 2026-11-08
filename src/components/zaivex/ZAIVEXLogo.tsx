import React from "react";

interface ZAIVEXLogoProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

export default function ZAIVEXLogo({
  size = 32,
  className = "",
  glow = true,
}: ZAIVEXLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label="ZAIVEX Digital Intelligence Logo"
      role="img"
    >
      {glow && (
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2563EB]/40 to-[#22D3EE]/30 blur-md pointer-events-none"
          style={{ transform: "scale(1.25)" }}
        />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full"
      >
        <defs>
          {/* Aurora Tech Primary Gradient: Electric Blue to Cyan */}
          <linearGradient id="zaivex-grad-primary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>

          {/* Core Accent Gradient */}
          <linearGradient id="zaivex-grad-core" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>

          {/* Background Disc */}
          <radialGradient id="zaivex-bg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#101A2D" />
            <stop offset="100%" stopColor="#080D19" />
          </radialGradient>
        </defs>

        {/* Outer orbital guide ring */}
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeOpacity="0.4"
          strokeDasharray="4 6"
        />

        {/* Inner subtle backdrop */}
        <circle cx="50" cy="50" r="42" fill="url(#zaivex-bg)" stroke="#22D3EE" strokeWidth="1" strokeOpacity="0.4" />

        {/* Diagonal dynamic slash behind */}
        <line
          x1="22"
          y1="78"
          x2="78"
          y2="22"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeOpacity="0.25"
        />

        {/* Geometric Angular Z Monogram */}
        {/* Top Horizontal Bar with Chamfered Tech Fin */}
        <path
          d="M26 28 L74 28 L66 38 L26 38 Z"
          fill="url(#zaivex-grad-primary)"
        />

        {/* Central High-Velocity Diagonal Blade */}
        <path
          d="M72 32 L34 70 L26 70 L64 32 Z"
          fill="url(#zaivex-grad-primary)"
        />

        {/* Core Energy Inset Line */}
        <line
          x1="67"
          y1="37"
          x2="33"
          y2="67"
          stroke="url(#zaivex-grad-core)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Bottom Horizontal Bar */}
        <path
          d="M34 64 L74 64 L74 74 L26 74 Z"
          fill="url(#zaivex-grad-primary)"
        />

        {/* Upper Right Orbital Pulse Node */}
        <circle cx="76" cy="26" r="3.5" fill="#22D3EE" />
        <circle cx="76" cy="26" r="6" stroke="#2563EB" strokeWidth="1" strokeOpacity="0.6" />

        {/* Lower Left Counter-Weight Tech Node */}
        <circle cx="24" cy="74" r="2.5" fill="#8B5CF6" />
      </svg>
    </div>
  );
}
