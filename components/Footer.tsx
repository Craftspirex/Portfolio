import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Footer() {
  return (
    <footer className="bg-[#080D19] border-t border-[#1E293B] py-12 sm:py-16 text-[#94A3B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-[#1E293B]">
            
            {/* Brand Info with Profile Avatar */}
            <div className="md:col-span-5 flex flex-col items-start">
              <Link href="/" className="flex items-center gap-3 mb-4 group" aria-label="Rayan Zaib — Home">
                <div className="relative w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-[#2563EB] to-[#22D3EE] shadow-md shadow-[#2563EB]/25 group-hover:shadow-[#22D3EE]/40 transition-all">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#101A2D]">
                    <Image
                      src="/images/profile.jpg"
                      alt="Rayan Zaib Logo"
                      fill
                      sizes="40px"
                      className="object-cover object-center group-hover:scale-105 transition-transform"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold tracking-wider text-[#F8FAFC] text-base sm:text-lg group-hover:text-[#22D3EE] transition-colors">
                    RAYAN ZAIB
                  </span>
                  <span className="text-[10px] font-mono text-[#94A3B8]">
                    Founder &amp; Digital Architect
                  </span>
                </div>
              </Link>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-sm mb-4 font-normal">
                Founder, Web Developer, and AI Builder turning ideas into resilient digital products and high-converting e-commerce experiences.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#101A2D] border border-[#1E293B] text-xs font-mono text-[#22D3EE] font-medium">
                <span>Parent Venture:</span>
                <strong className="text-[#F8FAFC]">A product of ARVÉN</strong>
              </div>
            </div>

            {/* Navigation links */}
            <div className="md:col-span-3">
              <h4 className="text-xs sm:text-[13px] font-mono uppercase tracking-wider text-[#F8FAFC] mb-3 sm:mb-4 font-semibold">
                Navigation
              </h4>
              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#94A3B8]">
                <li>
                  <a href="#work" className="hover:text-[#22D3EE] transition-colors">
                    Selected Work &amp; Case Studies
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#22D3EE] transition-colors">
                    Services &amp; Solutions
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#22D3EE] transition-colors">
                    About &amp; Background
                  </a>
                </li>
                <li>
                  <a href="#ecosystem" className="hover:text-[#22D3EE] transition-colors">
                    The ARVÉN Ecosystem
                  </a>
                </li>
                <li>
                  <a href="#insights" className="hover:text-[#22D3EE] transition-colors">
                    Insights &amp; Playbooks
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#22D3EE] transition-colors">
                    Contact &amp; Inquiries
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect & Verified Profiles */}
            <div className="md:col-span-4">
              <h4 className="text-xs sm:text-[13px] font-mono uppercase tracking-wider text-[#F8FAFC] mb-3 sm:mb-4 font-semibold">
                Verified Links
              </h4>
              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm text-[#94A3B8]">
                <li>
                  <a
                    href="https://www.linkedin.com/in/rayan-zaib-225b5a328/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors"
                  >
                    <span>LinkedIn Profile</span>
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://medmaster-demoversion.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors"
                  >
                    <span>MedMaster AI (Live Demo)</span>
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://ao-spicy-grill.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors"
                  >
                    <span>AO Spicy Grill (Live Website)</span>
                    <ExternalLink size={13} />
                  </a>
                </li>
                <li>
                  <a
                    href="https://excel-learning-hub-omega.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#22D3EE] transition-colors"
                  >
                    <span>Excel Learning Hub (Live Platform)</span>
                    <ExternalLink size={13} />
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs sm:text-[13px] font-mono text-[#64748B]">
            <p className="text-center sm:text-left">© {new Date().getFullYear()} Rayan Zaib · All rights reserved. A product of ARVÉN.</p>

            <a
              href="#home"
              className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-[#22D3EE] transition-colors p-2 rounded-lg hover:bg-[#101A2D]"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp size={15} />
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
