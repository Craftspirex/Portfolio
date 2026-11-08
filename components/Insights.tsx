"use client";

import { useState } from "react";
import { INSIGHTS } from "@/lib/data";
import { ArrowUpRight, BookOpen, Filter, ExternalLink, Clock, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/Reveal";

const CATEGORIES = [
  "All",
  "AI & Development",
  "Shopify & E-Commerce",
  "Design & UX",
  "Entrepreneurship",
] as const;

export default function Insights() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredInsights = selectedCategory === "All"
    ? INSIGHTS
    : INSIGHTS.filter((item) => item.category === selectedCategory);

  const linkedinProfileUrl = "https://www.linkedin.com/in/rayan-zaib-225b5a328/";

  return (
    <section className="py-20 sm:py-24 relative" id="insights">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6 border-b border-[#1E293B] pb-6 sm:pb-8">
            <div>
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono tracking-widest text-[#22D3EE] uppercase mb-2.5 sm:mb-3 font-semibold">
                <BookOpen size={15} />
                <span>PERSPECTIVES &amp; TECHNICAL NOTES</span>
              </div>
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F8FAFC]">
                Insights &amp;{" "}
                <span className="bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
                  Playbooks.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-[#94A3B8] max-w-md leading-relaxed">
              Technical perspectives on AI-assisted product development, high-performance Shopify storefronts, and digital venture building.
            </p>
          </div>
        </Reveal>

        {/* Category Filters */}
        <Reveal direction="up" delay={0.1}>
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-8 sm:mb-10">
            <span className="text-[11px] sm:text-xs md:text-[13px] font-mono text-[#94A3B8] flex items-center gap-1.5 mr-1 sm:mr-2 font-medium">
              <Filter size={14} className="text-[#22D3EE]" />
              <span>FILTER:</span>
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-[13px] font-mono transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] active:scale-95 ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white font-bold shadow-md shadow-[#2563EB]/30"
                    : "bg-[#0C1424] border border-[#1E293B] text-[#94A3B8] hover:border-[#22D3EE]/40 hover:text-[#F8FAFC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Articles Grid with AnimatePresence */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredInsights.map((article) => {
              const targetUrl = article.isDirectUrlVerified && article.directUrl
                ? article.directUrl
                : linkedinProfileUrl;

              return (
                <motion.article
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  key={article.slug}
                  className="p-6 sm:p-7 md:p-8 rounded-2xl border border-[#1E293B] bg-[#0C1424] hover:border-[#22D3EE]/50 transition-all duration-300 flex flex-col justify-between group shadow-lg shadow-black/40 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#22D3EE]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Top Metadata */}
                    <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] mb-4">
                      <span className="text-[#22D3EE] bg-[#2563EB]/15 px-3 py-1 rounded border border-[#22D3EE]/25 font-semibold">
                        {article.category}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 font-medium text-[#94A3B8]">
                        {article.contentType}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl md:text-[22px] font-bold text-[#F8FAFC] mb-3 leading-snug group-hover:text-[#22D3EE] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs sm:text-sm md:text-[15px] text-[#94A3B8] leading-relaxed mb-5 sm:mb-6 font-normal">
                      {article.summary}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2 sm:space-y-2.5 mb-5 sm:mb-6">
                      {article.points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#94A3B8]">
                          <span className="text-[#22D3EE] font-mono font-bold">›</span>
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer with verified LinkedIn destination */}
                  <div className="pt-4 sm:pt-5 border-t border-[#1E293B] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#64748B]">
                      <Clock size={13} />
                      <span>{article.readTime}</span>
                    </div>

                    <a
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors py-1"
                      aria-label={
                        article.isDirectUrlVerified
                          ? `Read ${article.title} on LinkedIn`
                          : "Connect on LinkedIn to discuss this topic"
                      }
                    >
                      <span>
                        {article.isDirectUrlVerified ? "Read Article" : "Discuss on LinkedIn"}
                      </span>
                      <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#22D3EE]" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* LinkedIn Connection Banner */}
        <Reveal direction="up" delay={0.2}>
          <div className="mt-10 sm:mt-12 p-5 sm:p-6 rounded-2xl bg-[#0C1424] border border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#94A3B8] shadow-xl">
            <div className="flex items-start sm:items-center gap-3">
              <Info size={18} className="text-[#22D3EE] shrink-0 mt-0.5 sm:mt-0" />
              <span className="leading-relaxed">
                Follow Rayan Zaib on LinkedIn for updates, product breakdown notes, and engineering writeups.
              </span>
            </div>
            <a
              href={linkedinProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#22D3EE] hover:underline shrink-0 text-xs sm:text-sm py-1"
            >
              <span>linkedin.com/in/rayan-zaib-225b5a328</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
