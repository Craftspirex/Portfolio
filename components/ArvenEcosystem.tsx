import { ARVEN_VENTURES } from "@/lib/data";
import { ArrowUpRight, Network, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ArvenEcosystem() {
  return (
    <section className="py-20 sm:py-24 bg-[#101A2D]/30 border-y border-[#1E293B] relative" id="ecosystem">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono tracking-widest text-[#22D3EE] uppercase mb-2.5 sm:mb-3 font-semibold">
                <Network size={15} />
                <span>PARENT COMPANY &amp; BRAND VENTURES</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F8FAFC]">
                The ARVÉN{" "}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  Ecosystem.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-md leading-relaxed">
              <strong className="text-[#F8FAFC]">ARVÉN</strong> serves as the parent holding entity and technological venture umbrella founded by Rayan Zaib to incubate proprietary software products and digital ventures.
            </p>
          </div>
        </Reveal>

        {/* Ecosystem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {ARVEN_VENTURES.map((venture, idx) => {
            const isHolding = idx === 0;
            return (
              <Reveal key={venture.name} delay={idx * 0.08} direction="up">
                <div
                  className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full ${
                    isHolding
                      ? "bg-gradient-to-b from-[#13213B] to-[#0C1424] border-[#22D3EE]/50 shadow-xl shadow-[#2563EB]/15"
                      : "bg-[#0C1424] border-[#1E293B] hover:border-[#22D3EE]/40 shadow-lg"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`text-xs font-mono uppercase px-2.5 py-1 rounded-full border font-semibold ${
                          isHolding
                            ? "bg-[#2563EB]/25 text-[#22D3EE] border-[#22D3EE]/40"
                            : "bg-white/5 text-[#94A3B8] border-white/10"
                        }`}
                      >
                        {venture.relationship}
                      </span>
                      <span className="text-xs font-mono text-[#64748B] font-medium">
                        {venture.status}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-[22px] font-bold text-[#F8FAFC] mb-1.5">
                      {venture.name}
                    </h3>
                    <span className="text-xs sm:text-[13px] font-mono text-[#22D3EE] block mb-3.5 font-medium">
                      {venture.role}
                    </span>

                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed mb-6 font-normal">
                      {venture.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1E293B] flex items-center justify-between">
                    <span className="text-xs font-mono text-[#64748B]">
                      {venture.type}
                    </span>
                    {venture.href && (
                      <a
                        href={venture.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#22D3EE] hover:underline py-1"
                      >
                        <span>Explore</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Note on brand distinction */}
        <Reveal direction="up" delay={0.25}>
          <div className="mt-8 sm:mt-10 p-4 sm:p-5 rounded-xl bg-[#0C1424]/80 border border-[#1E293B] flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#94A3B8] shadow-md">
            <Sparkles size={17} className="text-[#22D3EE] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="text-[#F8FAFC]">Brand Distinction:</strong> ARVÉN operates strictly as the technology and digital venture parent entity, independent from separate fashion and lifestyle ventures.
            </span>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
