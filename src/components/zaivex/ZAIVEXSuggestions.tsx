"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { KnowledgeEntry } from "@/src/data/zaivex-knowledge";

interface ZAIVEXSuggestionsProps {
  suggestions: KnowledgeEntry[];
  onSelect: (question: string) => void;
  title?: string;
}

export default function ZAIVEXSuggestions({
  suggestions,
  onSelect,
  title = "Suggested Inquiries",
}: ZAIVEXSuggestionsProps) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="w-full my-2 pt-1">
      {title && (
        <div className="flex items-center gap-1.5 mb-2 px-1">
          <Sparkles size={12} className="text-[#22D3EE]" />
          <span className="text-[11px] font-mono tracking-wider text-[#94A3B8] uppercase font-semibold">
            {title}
          </span>
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        {suggestions.map((entry) => (
          <button
            key={entry.id}
            type="button"
            onClick={() => onSelect(entry.question)}
            className="group flex items-center justify-between text-left px-3.5 py-2 rounded-xl bg-[#101A2D]/75 hover:bg-[#2563EB]/15 border border-[#1E293B] hover:border-[#22D3EE]/50 text-[#F8FAFC] text-xs transition-all duration-200 active:scale-[0.98] shadow-sm"
          >
            <span className="line-clamp-2 leading-relaxed text-[#94A3B8] group-hover:text-[#F8FAFC] transition-colors font-medium">
              {entry.question}
            </span>
            <span className="text-[#22D3EE] group-hover:translate-x-0.5 transition-transform text-[13px] ml-2 shrink-0">
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
