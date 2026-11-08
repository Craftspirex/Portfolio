import Image from "next/image";
import { ArrowUpRight, Compass, Cpu, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import Terminal from "@/components/Terminal";
import ScrambleText from "@/components/ScrambleText";

export default function About() {
  return (
    <section className="py-20 sm:py-24 relative" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-14 items-center">
          
          {/* Portrait & Visual side - Aurora Tech styling with authentic photo */}
          <div className="lg:col-span-5 relative">
            <Reveal direction="right">
              <div className="relative mx-auto max-w-xs sm:max-w-sm rounded-3xl overflow-hidden border border-[#1E293B] p-3 bg-[#0C1424] shadow-2xl group hover:border-[#22D3EE]/50 transition-colors duration-500">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden ring-1 ring-white/10">
                  <Image
                    src="/images/profile.jpg"
                    alt="Rayan Zaib — Founder & Developer"
                    fill
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 420px"
                    className="object-cover object-center transition-all duration-700 scale-100 group-hover:scale-105"
                    priority
                  />
                  {/* Soft ambient bottom blend */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080D19]/85 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Status Badge Over Image */}
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 rounded-xl bg-[#080D19]/90 backdrop-blur-md border border-[#1E293B] flex items-center justify-between shadow-xl">
                  <div>
                    <span className="text-[10px] sm:text-[11px] font-mono text-[#22D3EE] uppercase tracking-wider block font-semibold">
                      Location &amp; Hub
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-[#F8FAFC]">
                      Karachi, Pakistan
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] sm:text-[11px] font-mono text-[#94A3B8] uppercase tracking-wider block font-semibold">
                      Venture Lab
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#22D3EE]">
                      ARVÉN
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Bio & Philosophy side */}
          <div className="lg:col-span-7">
            <Reveal direction="left">
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono tracking-widest text-[#22D3EE] uppercase mb-2.5 sm:mb-3 font-semibold">
                <Compass size={15} />
                <span>THE BUILDER BEHIND THE SCREENS</span>
              </div>

              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F8FAFC] mb-5 sm:mb-6">
                <ScrambleText text="Curious by nature. " />
                <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  Builder by discipline.
                </span>
              </h2>

              <div className="space-y-3.5 sm:space-y-4 text-[#94A3B8] leading-relaxed text-sm sm:text-base md:text-lg mb-6 sm:mb-8 font-normal">
                <p>
                  I&apos;m Rayan Zaib, an independent founder, web developer, and AI product builder based in Karachi, Pakistan.
                  I operate at the intersection of modern frontend engineering, product strategy, and AI-assisted creation.
                </p>
                <p>
                  Rather than treating technology as abstract code, I approach every project with a founder&apos;s mindset:
                  identifying real business friction, structuring clear user journeys, and engineering robust digital products
                  that people genuinely use.
                </p>
                <p>
                  Through my parent brand <strong className="text-[#F8FAFC]">ARVÉN</strong>, I conceptualize and launch proprietary products like MedMaster AI
                  and Excel Learning Hub, while partnering with founders and clients globally to build bespoke web platforms and
                  high-converting Shopify storefronts.
                </p>
              </div>

              {/* Core Values / Strengths Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 pt-5 sm:pt-6 border-t border-[#1E293B] mb-6 sm:mb-8">
                <div className="p-4 sm:p-5 rounded-xl bg-[#0C1424] border border-[#1E293B] hover:border-[#2563EB]/45 transition-colors">
                  <Cpu size={20} className="text-[#2563EB] mb-2 sm:mb-2.5" />
                  <h3 className="text-sm sm:text-base font-bold text-[#F8FAFC] mb-1 sm:mb-1.5">AI-Assisted Efficiency</h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    Integrating state-of-the-art AI workflows to prototype, test, and iterate faster without compromising technical depth.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-[#0C1424] border border-[#1E293B] hover:border-[#22D3EE]/45 transition-colors">
                  <ShieldCheck size={20} className="text-[#22D3EE] mb-2 sm:mb-2.5" />
                  <h3 className="text-sm sm:text-base font-bold text-[#F8FAFC] mb-1 sm:mb-1.5">Authentic Execution</h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    Honest communication, verified technical stacks, and clean code that scales seamlessly without unnecessary dependencies.
                  </p>
                </div>
              </div>

              {/* Interactive Terminal Widget */}
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#22D3EE] font-semibold">
                    Interactive Shell
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-mono text-[#64748B]">
                    Terminal v1.0
                  </span>
                </div>
                <Terminal />
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="#contact"
                  data-magnetic
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#22D3EE] hover:underline group py-1"
                >
                  <span>Let&apos;s talk about your idea</span>
                  <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}
