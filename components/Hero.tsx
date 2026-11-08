"use client";

import { motion, Variants } from "framer-motion";
import { ArrowUpRight, MapPin, Code2, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[320px] sm:min-h-[420px] flex items-center justify-center">
      <div className="w-14 h-14 rounded-full border-2 border-[#2563EB]/30 border-t-[#22D3EE] animate-spin" />
    </div>
  ),
});

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section
      className="relative min-h-[calc(100dvh-75px)] flex items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24"
      id="home"
      aria-label="Hero — Rayan Zaib"
    >
      {/* Ambient background glows with Aurora Tech gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-[12%] left-[5%] w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-[#2563EB]/[0.10] rounded-full blur-[120px] sm:blur-[140px]" />
        <div className="absolute top-[30%] right-[3%] w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] bg-[#22D3EE]/[0.08] rounded-full blur-[100px] sm:blur-[130px]" />
        <div className="absolute top-[60%] left-[25%] w-[250px] sm:w-[350px] h-[250px] sm:h-[350px] bg-[#8B5CF6]/[0.05] rounded-full blur-[110px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-[#22D3EE]/25 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">

          {/* ── LEFT: Copy & Visual Hierarchy ───────────────────────── */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {/* Availability pill */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-1.5 rounded-full border border-[#22D3EE]/40 bg-[#2563EB]/[0.12] backdrop-blur-sm text-[11px] sm:text-xs md:text-[13px] font-mono font-medium tracking-wider text-[#22D3EE] mb-5 sm:mb-6 shadow-sm shadow-[#2563EB]/15"
            >
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse-dot" aria-hidden />
              <span>AVAILABLE FOR SELECT VENTURES & CLIENT SCOPES</span>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              variants={itemVariants}
              className="text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.22em] text-[#94A3B8] uppercase mb-3 sm:mb-3.5"
            >
              FOUNDER · DIGITAL ARCHITECT · AI BUILDER
            </motion.p>

            {/* Headline with responsive fluid typography */}
            <motion.h1
              variants={itemVariants}
              className="text-[clamp(2.1rem,5.5vw,4.5rem)] font-bold tracking-tight text-[#F8FAFC] leading-[1.08] mb-5 sm:mb-6"
            >
              I turn ideas into{" "}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                digital products.
              </span>
            </motion.h1>

            {/* Supporting copy: high contrast, readable sizing */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-[#94A3B8] leading-relaxed max-w-xl mb-7 sm:mb-9 font-normal"
            >
              I build AI-powered applications, high-performance websites, and bespoke eCommerce platforms that convert vision into scalable, revenue-generating software.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto"
            >
              <a
                href="#work"
                data-magnetic
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#22D3EE] text-white hover:opacity-95 shadow-lg shadow-[#2563EB]/30 transition-all hover:scale-[1.02] active:scale-98 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight size={17} />
              </a>
              <a
                href="#contact"
                data-magnetic
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base border border-[#1E293B] bg-[#101A2D]/90 text-[#F8FAFC] hover:border-[#22D3EE]/50 hover:bg-[#13213B] hover:text-[#FFFFFF] transition-all active:scale-98 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight size={16} />
              </a>
            </motion.div>

            {/* Meta badges: Responsive wrapping */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 sm:gap-5 pt-5 sm:pt-6 border-t border-[#1E293B] text-[11px] sm:text-xs md:text-[13px] text-[#94A3B8] font-mono"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <MapPin size={14} className="text-[#22D3EE]" aria-hidden />
                <span>Karachi, Pakistan</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Code2 size={14} className="text-[#2563EB]" aria-hidden />
                <span>Full-Stack &amp; AI Builder</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Sparkles size={14} className="text-[#8B5CF6]" aria-hidden />
                <span>A product of ARVÉN</span>
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: 3D Signature Visual ─────────────────────────── */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center justify-center w-full"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <div className="relative w-full max-w-[420px] lg:max-w-none flex flex-col items-center">
              <div
                className="relative w-full h-[300px] xs:h-[340px] sm:h-[400px] lg:h-[460px] rounded-2xl flex items-center justify-center overflow-visible"
              >
                {/* Aurora ambient back-glow */}
                <div
                  aria-hidden
                  className="absolute inset-0 m-auto w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-[#2563EB]/15 to-[#22D3EE]/15 blur-[70px] sm:blur-[90px] pointer-events-none"
                />
                <HeroScene />
              </div>

              {/* Caption strip */}
              <div className="w-full flex items-center justify-between px-2 mt-2 text-[10px] sm:text-[11px] font-mono text-[#94A3B8] border-t border-[#1E293B] pt-2 sm:pt-2.5">
                <span>INTERACTIVE 3D SIGNATURE</span>
                <span className="text-[#22D3EE] font-semibold">CLICK / MOVE TO ROTATE</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator - hidden on small mobile viewports to prevent clutter */}
      <motion.div
        className="hidden md:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] font-mono tracking-widest text-[#94A3B8]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        aria-hidden
      >
        <span>SCROLL</span>
        <motion.div
          className="w-[1.5px] h-5 bg-gradient-to-b from-[#22D3EE]/70 to-transparent"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
