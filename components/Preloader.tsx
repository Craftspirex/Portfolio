"use client";

import React, { useEffect, useState } from "react";
import ZAIVEXLogo from "./zaivex/ZAIVEXLogo";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING ARVÉN OS");
  const [isDone, setIsDone] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Only show once per session for best UX, but can be forced on first load
    const hasSeen = sessionStorage.getItem("rz_intro_seen");
    if (hasSeen === "true") {
      setShouldRender(false);
      return;
    }

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }

        const next = prev + Math.floor(Math.random() * 8) + 4;
        if (next > 100) return 100;

        // Dynamic status updates
        if (next > 25 && next <= 55) {
          setStatusText("LOADING 3D GEOMETRY ENGINE");
        } else if (next > 55 && next <= 85) {
          setStatusText("CONNECTING ZAIVEX INTELLIGENCE");
        } else if (next > 85) {
          setStatusText("SYSTEM READY · ENTERING");
        }
        return next;
      });
    }, 45);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const exitTimer = setTimeout(() => {
        setIsDone(true);
        sessionStorage.setItem("rz_intro_seen", "true");
        setTimeout(() => setShouldRender(false), 700);
      }, 350);
      return () => clearTimeout(exitTimer);
    }
  }, [progress]);

  if (!shouldRender) return null;

  return (
    <div
      aria-label="Portfolio Loading Screen"
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#080D19] transition-all duration-700 select-none ${
        isDone
          ? "opacity-0 pointer-events-none scale-105 blur-sm"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Background radial aurora glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-gradient-to-tr from-[#2563EB]/20 to-[#22D3EE]/15 blur-[100px] sm:blur-[130px] animate-pulse" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-xs sm:max-w-sm px-6 text-center">
        {/* Central Luminous 3D-like Monogram */}
        <div className="relative mb-6 sm:mb-8">
          <div className="absolute inset-0 rounded-full bg-[#2563EB]/30 blur-2xl animate-pulse" />
          <div className="relative p-4 rounded-3xl bg-[#101A2D]/90 border border-[#22D3EE]/40 shadow-2xl shadow-[#2563EB]/35">
            <ZAIVEXLogo size={64} glow={true} />
          </div>

          {/* Rotating orbital rings */}
          <div className="absolute inset-[-12px] sm:inset-[-14px] rounded-full border border-[#22D3EE]/35 border-dashed animate-spin-slow pointer-events-none" />
          <div className="absolute inset-[-20px] sm:inset-[-24px] rounded-full border border-[#2563EB]/20 pointer-events-none" />
        </div>

        {/* Brand identity */}
        <div className="mb-5 sm:mb-6">
          <span className="text-[11px] font-mono tracking-[0.25em] text-[#22D3EE] uppercase font-bold block mb-1">
            RAYAN ZAIB
          </span>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F8FAFC]">
            ARVÉN VENTURE LAB
          </h1>
        </div>

        {/* Counter and Progress Track */}
        <div className="w-full mb-3">
          <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] mb-2">
            <span className="text-[10px] sm:text-[11px] text-[#22D3EE] tracking-wider uppercase">
              {statusText}
            </span>
            <span className="text-[#F8FAFC] font-bold">{progress}%</span>
          </div>

          {/* Glowing bar */}
          <div className="w-full h-1.5 rounded-full bg-[#101A2D] border border-[#1E293B] overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] transition-all duration-150 shadow-[0_0_12px_#22D3EE]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Micro detail */}
        <div className="flex items-center gap-2 text-[10px] font-mono text-[#22D3EE]/80 pt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-ping" />
          <span>ZAIVEX ENGINE ONLINE</span>
        </div>
      </div>
    </div>
  );
}
