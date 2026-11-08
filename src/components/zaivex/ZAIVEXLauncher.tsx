"use client";

import React from "react";
import ZAIVEXLogo from "./ZAIVEXLogo";

interface ZAIVEXLauncherProps {
  isOpen: boolean;
  onClick: () => void;
  hasUnread?: boolean;
}

export default function ZAIVEXLauncher({
  isOpen,
  onClick,
}: ZAIVEXLauncherProps) {
  return (
    <div
      id="zaivex-launcher-container"
      className="fixed z-[99999] select-none"
      style={{
        position: "fixed",
        bottom: "max(20px, env(safe-area-inset-bottom, 20px))",
        left: "max(20px, env(safe-area-inset-left, 20px))",
        zIndex: 99999,
        visibility: "visible",
        opacity: 1,
        pointerEvents: "auto",
      }}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={
          isOpen
            ? "Minimize ZAIVEX Assistant"
            : "Open ZAIVEX Digital Intelligence Assistant"
        }
        aria-expanded={isOpen}
        title="Chat with ZAIVEX"
        className="group relative flex items-center justify-center w-[56px] h-[56px] sm:w-[60px] sm:h-[60px] rounded-full border border-[#22D3EE]/50 shadow-[0_0_30px_rgba(37,99,235,0.45)] transition-all duration-300 hover:scale-108 active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#22D3EE]"
        style={{
          backgroundColor: "#101A2D",
          borderRadius: "9999px",
          cursor: "pointer",
        }}
      >
        {/* Aurora ambient background glow pulse */}
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#2563EB]/40 to-[#22D3EE]/30 blur-lg group-hover:from-[#2563EB]/60 group-hover:to-[#22D3EE]/50 transition-all duration-300 pointer-events-none animate-pulse"
          style={{ transform: "scale(1.2)" }}
        />

        {/* Outer orbital spinning indicator ring */}
        <div className="absolute inset-[-4px] rounded-full border border-dashed border-[#22D3EE]/50 group-hover:border-[#22D3EE] transition-colors pointer-events-none animate-spin-slow" />

        {/* Custom Geometric Z Monogram */}
        <div className="relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
          <ZAIVEXLogo size={36} glow={false} />
        </div>

        {/* Online Status Beacon */}
        <span
          className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#22D3EE] border-2 border-[#101A2D] shadow-[0_0_10px_#22D3EE] z-20 pointer-events-none"
          title="Status: Online"
        >
          <span className="absolute inset-0 rounded-full bg-[#22D3EE] animate-ping opacity-80" />
        </span>

        {/* Desktop Tooltip */}
        {!isOpen && (
          <div className="hidden lg:group-hover:flex items-center gap-2 absolute left-full ml-3.5 px-3.5 py-2 rounded-xl bg-[#080D19]/95 border border-[#1E293B] text-[#F8FAFC] text-xs font-semibold shadow-2xl shadow-black/90 whitespace-nowrap pointer-events-none transition-all z-30">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>
              Chat with <strong className="text-[#22D3EE]">ZAIVEX</strong>
            </span>
            <span className="text-[10px] font-mono text-[#94A3B8] ml-1">
              [Click to open]
            </span>
          </div>
        )}
      </button>
    </div>
  );
}
