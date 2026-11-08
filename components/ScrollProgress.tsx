"use client";

import { useScroll, useSpring, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] origin-left h-[2px]"
      style={{
        scaleX,
        background: "linear-gradient(to right, #2563EB, #22D3EE, #8B5CF6)",
        boxShadow: "0 0 12px rgba(34, 211, 238, 0.75)",
      }}
      aria-hidden="true"
    />
  );
}
