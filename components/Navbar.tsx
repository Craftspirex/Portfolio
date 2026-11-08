"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X, Sparkles, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { initSoundEnabled, playClick, playHover } from "@/lib/sound";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("rz-sound");
    if (stored === "on") {
      setSoundOn(true);
      initSoundEnabled(true);
    }
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    initSoundEnabled(next);
    localStorage.setItem("rz-sound", next ? "on" : "off");
    if (next) playClick();
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["work", "services", "about", "ecosystem", "insights", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [open]);

  // Handle escape key to close menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleLinkClick = () => {
    playClick();
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080D19]/90 backdrop-blur-xl border-b border-[#1E293B] shadow-2xl shadow-black/70 py-3"
          : "bg-transparent border-b border-white/[0.04] py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* ── Brand Identity: High-End Personal Photo Integration ──── */}
        <a
          href="/"
          data-magnetic
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-2xl p-1 transition-all active:scale-95"
          aria-label="Rayan Zaib — Home"
        >
          {/* Authentic Portrait with subtle aurora border & soft cyan glow */}
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full p-[2px] bg-gradient-to-tr from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] shadow-lg shadow-[#2563EB]/25 group-hover:shadow-[#22D3EE]/40 transition-all">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#101A2D]">
              <Image
                src="/images/profile.jpg"
                alt="Rayan Zaib — Professional Portrait"
                fill
                sizes="(max-width: 640px) 40px, 44px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-108"
                priority
              />
            </div>
            {/* Active presence beacon indicator */}
            <span
              className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#22D3EE] border-2 border-[#080D19] shadow-[0_0_8px_#22D3EE]"
              title="Status: Online & Available"
            />
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-[15px] font-bold tracking-tight text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                Rayan Zaib
              </span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono tracking-wider text-[#94A3B8] uppercase">
              Founder · ARVÉN
            </span>
          </div>
        </a>

        {/* ── Desktop Nav Links (Aurora Tech Refinement) ────────────── */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[14px] lg:text-[15px] font-medium text-[#94A3B8]"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={playHover}
                onClick={playClick}
                className={`relative py-1 transition-colors hover:text-[#F8FAFC] focus:outline-none focus-visible:text-[#22D3EE] group ${
                  isActive ? "text-[#22D3EE] font-semibold" : ""
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#2563EB] to-[#22D3EE] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* ── Action Controls: Sound Toggle, CTA & Mobile Menu Button ─ */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Interactive Sound Effects Toggle */}
          <button
            type="button"
            data-magnetic
            onClick={toggleSound}
            title={soundOn ? "Mute interactive audio" : "Enable interactive audio"}
            aria-label={soundOn ? "Mute interactive audio" : "Enable interactive audio"}
            className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/[0.04] border border-[#1E293B] text-[#94A3B8] hover:text-[#22D3EE] hover:border-[#22D3EE]/40 hover:bg-[#101A2D] transition-all"
          >
            {soundOn ? (
              <Volume2 size={16} className="text-[#22D3EE]" />
            ) : (
              <VolumeX size={16} />
            )}
          </button>

          {/* Desktop Primary CTA */}
          <motion.a
            href="#contact"
            data-magnetic
            onClick={playClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#22D3EE] text-white shadow-lg shadow-[#2563EB]/25 hover:shadow-[#22D3EE]/30 transition-all hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
          >
            <span>Let&apos;s Collaborate</span>
            <ArrowUpRight size={15} />
          </motion.a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            data-magnetic
            onClick={() => setOpen((prev) => !prev)}
            className="md:hidden p-2.5 text-[#F8FAFC] hover:text-[#22D3EE] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-xl bg-white/[0.04] border border-[#1E293B] active:scale-95 transition-all"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                {open ? <X size={22} className="text-[#22D3EE]" /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* ── Mobile Fullscreen Drawer (Aurora Tech) ───────────────── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop Dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="md:hidden fixed inset-0 top-[65px] bg-[#080D19]/85 backdrop-blur-md z-40"
              aria-hidden="true"
            />

            {/* Menu Drawer Container */}
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden fixed top-[65px] left-0 right-0 max-h-[calc(100dvh-65px)] overflow-y-auto bg-[#080D19] border-b border-[#1E293B] px-5 py-6 z-50 shadow-2xl shadow-black/90"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between px-3 py-1 mb-1 border-b border-white/[0.04] pb-2">
                  <span className="text-[11px] font-mono tracking-widest text-[#22D3EE] uppercase font-semibold">
                    Navigation Menu
                  </span>
                  <span className="text-[11px] font-mono text-[#94A3B8]">
                    v2.0
                  </span>
                </div>

                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={handleLinkClick}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}
                    className="flex items-center justify-between py-3 px-3.5 rounded-xl text-base font-semibold text-[#F8FAFC] hover:text-[#22D3EE] hover:bg-[#101A2D] transition-colors border border-transparent hover:border-[#1E293B] active:bg-[#13213B]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} className="text-[#64748B]" />
                  </motion.a>
                ))}

                {/* Mobile Drawer CTA */}
                <div className="mt-5 pt-5 border-t border-white/[0.06] flex flex-col gap-3">
                  <motion.a
                    href="#contact"
                    onClick={handleLinkClick}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28 }}
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white shadow-lg shadow-[#2563EB]/30 active:scale-98 transition-all"
                  >
                    <span>Let&apos;s Collaborate</span>
                    <ArrowUpRight size={16} />
                  </motion.a>

                  <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-[#94A3B8] pt-2">
                    <Sparkles size={13} className="text-[#22D3EE]" />
                    <span>A product of ARVÉN Venture Lab</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
