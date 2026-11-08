"use client";

import React, { useState, useEffect } from "react";
import ZAIVEXLogo from "./ZAIVEXLogo";

interface ZAIVEXOrbCompanionProps {
  onOpenChat: () => void;
  isOpen: boolean;
}

const ORB_MESSAGES = [
  "Hello! I am ZAIVEX.",
  "Ask me anything about Rayan.",
  "Check out MedMaster AI!",
  "Explore the ARVÉN ventures.",
  "Looking for custom web dev?",
  "Need high-speed Shopify stores?",
  "Click me to open interactive shell.",
];

export default function ZAIVEXOrbCompanion({
  onOpenChat,
  isOpen,
}: ZAIVEXOrbCompanionProps) {
  const [currentMessage, setCurrentMessage] = useState("");
  const [msgIndex, setMsgIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isBlinking, setIsBlinking] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Natural pupil/core eye tracking relative to window
  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  // Natural blinking interval
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 4200);
    return () => clearInterval(blinkInterval);
  }, []);

  // Typewriter effect cycle for speech bubble
  useEffect(() => {
    if (isOpen) return;

    let charIdx = 0;
    const targetText = ORB_MESSAGES[msgIndex];
    setCurrentMessage("");
    setIsTyping(true);

    const typeTimer = setInterval(() => {
      if (charIdx < targetText.length) {
        setCurrentMessage(targetText.substring(0, charIdx + 1));
        charIdx++;
      } else {
        clearInterval(typeTimer);
        setIsTyping(false);

        // Pause then advance to next message
        setTimeout(() => {
          setMsgIndex((prev) => (prev + 1) % ORB_MESSAGES.length);
        }, 4000);
      }
    }, 45);

    return () => clearInterval(typeTimer);
  }, [msgIndex, isOpen]);

  return (
    <div className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 flex items-end gap-3 pointer-events-none select-none">
      {/* The 3D Responsive Interactive Companion Orb (Left Side) */}
      <button
        type="button"
        onClick={onOpenChat}
        aria-label={isOpen ? "Minimize ZAIVEX Assistant" : "Open ZAIVEX Digital Intelligence"}
        aria-expanded={isOpen}
        title="ZAIVEX — Digital Intelligence of Rayan Zaib"
        className="pointer-events-auto group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#080D19] border border-[#367FFF]/60 hover:border-[#70A7FF] shadow-2xl shadow-[#176BFF]/40 hover:shadow-[#176BFF]/70 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#367FFF]"
      >
        {/* Breathing Outer Ambient Aura */}
        <div className="absolute inset-0 rounded-full bg-[#176BFF]/35 blur-xl group-hover:bg-[#367FFF]/60 transition-all duration-300 pointer-events-none animate-pulse" />

        {/* Orbit ring with micro spinning nodes */}
        <div className="absolute inset-[-4px] rounded-full border border-dashed border-[#367FFF]/50 group-hover:border-[#70A7FF]/80 transition-colors pointer-events-none animate-spin-slow" />

        {/* Inner Eyeball / Responsive Core with Cursor Following */}
        <div
          className={`relative z-10 flex items-center justify-center transition-transform duration-150 ${
            isBlinking ? "scale-y-10" : "scale-y-100"
          }`}
          style={{
            transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
          }}
        >
          <ZAIVEXLogo size={36} glow={false} />
        </div>

        {/* Status node */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-[#367FFF] border-2 border-[#080D19] shadow-[0_0_8px_#367FFF]" />
      </button>

      {/* Interactive Floating Speech Bubble with Typing Text (Positioned to the right of the left orb) */}
      {!isOpen && currentMessage && (
        <div
          onClick={onOpenChat}
          className="pointer-events-auto cursor-pointer hidden md:flex items-center gap-2 max-w-[260px] px-4 py-2.5 rounded-2xl bg-[#080D19]/95 border border-[#367FFF]/40 text-[#F4F7FC] text-xs font-medium shadow-2xl shadow-black/80 backdrop-blur-xl transition-all duration-300 hover:border-[#70A7FF] hover:scale-105 group"
        >
          <span className="w-2 h-2 rounded-full bg-[#367FFF] animate-pulse shrink-0" />
          <div className="flex-1 leading-snug">
            <span className="text-[#D1DDF0] group-hover:text-white transition-colors">
              {currentMessage}
            </span>
            {isTyping && <span className="text-[#367FFF] font-bold animate-pulse">|</span>}
          </div>
        </div>
      )}
    </div>
  );
}
