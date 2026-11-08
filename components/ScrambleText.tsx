"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

interface Props {
  text: string;
  className?: string;
}

export default function ScrambleText({ text, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref as React.RefObject<HTMLElement>, { once: true, margin: "-5% 0px" });
  const [displayed, setDisplayed] = useState(text);
  const hasTriggered = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayed(text);
      return;
    }
    if (!inView || hasTriggered.current) return;
    hasTriggered.current = true;

    let frame = 0;
    const totalFrames = 18;
    const revealPerFrame = Math.ceil(text.length / totalFrames);

    const interval = setInterval(() => {
      frame++;
      const revealedChars = frame * revealPerFrame;
      setDisplayed(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < revealedChars) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      if (revealedChars >= text.length) {
        setDisplayed(text);
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [inView, text]);

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}
