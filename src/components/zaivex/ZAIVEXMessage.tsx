"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import ZAIVEXLogo from "./ZAIVEXLogo";
import ZAIVEXSuggestions from "./ZAIVEXSuggestions";
import { KnowledgeEntry } from "@/src/data/zaivex-knowledge";

export interface ChatMessage {
  id: string;
  sender: "user" | "zaivex";
  text: string;
  timestamp: string;
  actionLink?: {
    label: string;
    href: string;
  };
  followUps?: KnowledgeEntry[];
  isFallback?: boolean;
}

interface ZAIVEXMessageProps {
  message: ChatMessage;
  onSelectSuggestion?: (question: string) => void;
  onContactClick?: () => void;
}

export default function ZAIVEXMessage({
  message,
  onSelectSuggestion,
  onContactClick,
}: ZAIVEXMessageProps) {
  const isUser = message.sender === "user";

  return (
    <div
      className={`flex flex-col w-full my-2 animate-fadeIn ${
        isUser ? "items-end" : "items-start"
      }`}
    >
      <div
        className={`flex items-start gap-2.5 max-w-[92%] sm:max-w-[85%] ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Avatar */}
        {!isUser ? (
          <div className="shrink-0 mt-0.5">
            <ZAIVEXLogo size={28} glow={false} />
          </div>
        ) : (
          <div className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#22D3EE] flex items-center justify-center text-white text-[11px] font-bold shadow-md shadow-[#2563EB]/20 mt-0.5">
            You
          </div>
        )}

        {/* Message bubble */}
        <div
          className={`px-4 py-3 rounded-2xl text-[13px] sm:text-sm leading-relaxed shadow-lg ${
            isUser
              ? "bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white rounded-tr-sm"
              : "bg-[#101A2D]/95 border border-[#1E293B] text-[#F8FAFC] rounded-tl-sm backdrop-blur-md shadow-black/40"
          }`}
        >
          <div className="whitespace-pre-line break-words">{message.text}</div>

          {/* Action Link button */}
          {message.actionLink && (
            <div className="mt-3 pt-2.5 border-t border-white/10">
              <a
                href={message.actionLink.href}
                target={message.actionLink.href.startsWith("http") ? "_blank" : undefined}
                rel={message.actionLink.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-all active:scale-95 shadow-md shadow-[#2563EB]/25"
              >
                <span>{message.actionLink.label}</span>
                <ExternalLink size={13} />
              </a>
            </div>
          )}

          {/* Fallback Direct Contact Action */}
          {message.isFallback && onContactClick && (
            <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#22D3EE] hover:text-[#080D19] text-white text-xs font-semibold transition-all"
              >
                Go to Contact Form
              </button>
              <a
                href="mailto:rayanzaib.support@gmail.com"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#94A3B8] text-xs font-medium transition-all"
              >
                Email Directly
              </a>
            </div>
          )}

          {/* Timestamp */}
          <div
            className={`text-[10px] font-mono mt-1.5 ${
              isUser ? "text-white/70 text-right" : "text-[#22D3EE]/75"
            }`}
          >
            {message.timestamp}
          </div>
        </div>
      </div>

      {/* Follow-up suggestions */}
      {!isUser && message.followUps && message.followUps.length > 0 && onSelectSuggestion && (
        <div className="w-full pl-9 pr-2 mt-1">
          <ZAIVEXSuggestions
            suggestions={message.followUps}
            onSelect={onSelectSuggestion}
            title="Relevant Follow-Ups"
          />
        </div>
      )}
    </div>
  );
}
