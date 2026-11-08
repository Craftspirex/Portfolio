"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useMotionValue(-100);
  const ringY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const ringConfig = { damping: 20, stiffness: 150, mass: 0.8 };

  const dotX = useSpring(cursorX, springConfig);
  const dotY = useSpring(cursorY, springConfig);
  const smoothRingX = useSpring(ringX, ringConfig);
  const smoothRingY = useSpring(ringY, ringConfig);

  const isVisibleRef = useRef(false);

  useEffect(() => {
    // Skip on touch devices or reduced motion
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 4);
      cursorY.set(e.clientY - 4);
      ringX.set(e.clientX - 16);
      ringY.set(e.clientY - 16);

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
      }

      // Magnetic pull for elements with data-magnetic attribute
      const magnets = document.querySelectorAll<HTMLElement>("[data-magnetic]");
      magnets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenterX = rect.left + rect.width / 2;
        const elCenterY = rect.top + rect.height / 2;
        const dx = e.clientX - elCenterX;
        const dy = e.clientY - elCenterY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const threshold = 90;

        if (dist < threshold) {
          const strength = (1 - dist / threshold) * 0.35;
          el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
          el.style.transition = "transform 0.15s ease-out";
        } else {
          el.style.transform = "";
          el.style.transition = "transform 0.4s ease-out";
        }
      });
    };

    const onLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
      ringX.set(-100);
      ringY.set(-100);
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        el.style.transform = "";
      });
    };
  }, [cursorX, cursorY, ringX, ringY]);

  return (
    <>
      {/* Inner dot with cyan aurora glow */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]"
        style={{ x: dotX, y: dotY }}
        aria-hidden="true"
      />
      {/* Outer ring with electric blue accent */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-8 h-8 rounded-full border border-[#2563EB]/60 bg-[#2563EB]/5 backdrop-blur-[1px]"
        style={{ x: smoothRingX, y: smoothRingY }}
        aria-hidden="true"
      />
    </>
  );
}
