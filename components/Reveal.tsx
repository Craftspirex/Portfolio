"use client";

import { useRef, useEffect } from "react";
import { useInView, UseInViewOptions, motion, MotionProps } from "framer-motion";

interface RevealProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  once?: boolean;
  threshold?: number;
  as?: keyof JSX.IntrinsicElements;
}

const DIRECTION_MAP = {
  up: { y: 30 },
  down: { y: -30 },
  left: { x: 30 },
  right: { x: -30 },
  none: {},
};

/**
 * Scroll-triggered reveal wrapper using Framer Motion's useInView.
 * Respects prefers-reduced-motion automatically via Framer.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  once = true,
  threshold = 0.15,
  as = "div",
  ...rest
}: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: threshold } as UseInViewOptions);

  const initial = { opacity: 0, ...DIRECTION_MAP[direction] };
  const animate = isInView
    ? { opacity: 1, x: 0, y: 0 }
    : initial;

  const Component = motion[as as keyof typeof motion] as typeof motion.div;

  return (
    <Component
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
