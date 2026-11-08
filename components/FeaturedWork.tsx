"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { PROJECTS, Project } from "@/lib/data";
import Reveal from "@/components/Reveal";
import ScrambleText from "@/components/ScrambleText";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only apply 3D tilt on devices with genuine pointer/hover capability
    if (window.matchMedia("(hover: none)").matches) return;

    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    card.style.transition = "transform 0.5s ease-out";
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transition = "transform 0.1s ease-out";
  };

  return (
    <Reveal delay={index * 0.08} direction="up">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className="group relative rounded-2xl border border-[#1E293B] bg-[#0C1424] p-6 sm:p-7 md:p-8 hover:border-[#22D3EE]/50 transition-all duration-300 shadow-xl shadow-black/50 flex flex-col justify-between h-full overflow-hidden"
      >
        {/* Dynamic Hover Spotlight with Aurora Cyan */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
          style={{
            background: "radial-gradient(600px circle at var(--mouse-x, 0) var(--mouse-y, 0), rgba(34, 211, 238, 0.12), transparent 45%)",
          }}
        />

        <div>
          {/* Top bar: Number & Status */}
          <div className="flex items-center justify-between mb-5 sm:mb-6 border-b border-[#1E293B] pb-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="font-mono text-xs font-bold text-[#22D3EE] px-2.5 py-1 rounded bg-[#2563EB]/15 border border-[#22D3EE]/30">
                {project.number}
              </span>
              <span className="text-[11px] sm:text-xs md:text-[13px] font-mono uppercase tracking-wider text-[#94A3B8] font-medium">
                {project.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-mono font-medium ${
                  project.status === "Live"
                    ? "bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/35"
                    : project.status === "Demo Available"
                    ? "bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/35"
                    : "bg-white/5 text-[#94A3B8] border border-white/10"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse-dot" />
                {project.status}
              </span>
            </div>
          </div>

          {/* Title & Tagline */}
          <h3 className="text-xl sm:text-2xl md:text-[25px] font-bold text-[#F8FAFC] tracking-tight mb-2 group-hover:text-[#22D3EE] transition-colors">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm md:text-base font-medium text-[#22D3EE] mb-3 sm:mb-4">
            {project.tagline}
          </p>

          {/* Description */}
          <p className="text-xs sm:text-sm md:text-[15px] text-[#94A3B8] leading-relaxed mb-5 sm:mb-6 font-normal">
            {project.description}
          </p>

          {/* Contribution / Role */}
          <div className="mb-5 sm:mb-6 p-3 sm:p-3.5 rounded-xl bg-[#101A2D]/80 border border-[#1E293B]">
            <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1 font-medium">
              Role &amp; Contribution
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#F8FAFC]">
              {project.role}
            </span>
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6 sm:mb-8">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[11px] sm:text-xs font-mono px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-md bg-[#13213B] border border-[#1E293B] text-[#94A3B8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action links */}
        <div className="pt-4 sm:pt-5 border-t border-[#1E293B] flex items-center justify-between gap-3">
          {project.caseStudyAvailable ? (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:text-[#22D3EE] transition-colors py-1 group/link"
            >
              <span>Read Case Study</span>
              <ArrowUpRight size={15} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform text-[#22D3EE]" />
            </Link>
          ) : (
            <span className="text-[11px] sm:text-xs font-mono text-[#64748B]">Case study in progress</span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#22D3EE] hover:underline py-1"
            >
              <span>Launch</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function FeaturedWork() {
  return (
    <section className="py-20 sm:py-24 relative" id="work">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6 border-b border-[#1E293B] pb-6 sm:pb-8">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono tracking-widest text-[#22D3EE] uppercase mb-2.5 sm:mb-3 font-semibold">
                <Sparkles size={15} />
                <span>PORTFOLIO &amp; PRODUCTS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F8FAFC]">
                <ScrambleText text="Featured Work & " />
                <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  Ventures.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-md leading-relaxed">
              Production applications, AI platforms, and bespoke commercial platforms engineered for real impact.
            </p>
          </div>
        </Reveal>

        {/* Project Grid: Fully responsive for mobile, tablet & desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
