"use client";

import { useRef } from "react";
import { SERVICES, Service } from "@/lib/data";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import ScrambleText from "@/components/ScrambleText";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(hover: none)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <Reveal delay={index * 0.07} direction="up">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="relative p-6 sm:p-7 md:p-8 rounded-2xl border border-[#1E293B] bg-[#0C1424] hover:border-[#22D3EE]/50 transition-all duration-300 flex flex-col justify-between h-full group shadow-lg shadow-black/40 overflow-hidden"
      >
        {/* Dynamic Bento Spotlight with Aurora Cyan */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
          style={{
            background:
              "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(34,211,238,0.12), transparent 60%)",
          }}
        />

        <div>
          <div className="flex items-center justify-between mb-5 sm:mb-6">
            <span className="font-mono text-xs font-bold text-[#22D3EE] bg-[#2563EB]/15 px-2.5 py-1 rounded border border-[#22D3EE]/30">
              0{index + 1}
            </span>
            <span className="text-[11px] sm:text-xs md:text-[13px] font-mono text-[#94A3B8] uppercase tracking-wider font-medium">
              {service.category}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl md:text-[22px] font-bold text-[#F8FAFC] mb-2.5 sm:mb-3.5 group-hover:text-[#22D3EE] transition-colors">
            {service.title}
          </h3>

          <p className="text-xs sm:text-sm md:text-[15px] text-[#94A3B8] leading-relaxed mb-5 sm:mb-6 font-normal">
            {service.description}
          </p>

          <div className="mb-5 sm:mb-6">
            <span className="block text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#94A3B8] mb-2.5 sm:mb-3 font-semibold">
              Key Deliverables
            </span>
            <ul className="space-y-2 sm:space-y-2.5">
              {service.deliverables.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8]">
                  <CheckCircle2 size={15} className="text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 sm:pt-6 border-t border-[#1E293B] flex items-center justify-between">
          <span className="text-[11px] sm:text-xs font-mono text-[#64748B]">
            Ideal for: {service.forWhom.split(" ")[0]}...
          </span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#22D3EE] hover:underline py-1"
          >
            <span>Inquire Now</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section className="py-20 sm:py-24 bg-[#101A2D]/40 border-y border-[#1E293B] relative" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
            <div>
              <span className="text-xs sm:text-[13px] font-mono tracking-widest text-[#22D3EE] uppercase block mb-2.5 sm:mb-3 font-semibold">
                WHAT I DELIVER
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F8FAFC]">
                <ScrambleText text="Specialized Services & " />
                <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  Capabilities.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-md leading-relaxed">
              Direct collaboration with founders, agencies, and brands. Honest scopes, modern code, and measurable outcomes.
            </p>
          </div>
        </Reveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
