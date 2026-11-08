"use client";

import React, { useState, useRef, useEffect, KeyboardEvent } from "react";
import { X, RotateCcw, Send, ShieldCheck, HelpCircle } from "lucide-react";
import ZAIVEXLogo from "./ZAIVEXLogo";
import ZAIVEXMessage, { ChatMessage } from "./ZAIVEXMessage";
import ZAIVEXSuggestions from "./ZAIVEXSuggestions";
import { matchQuestion, getEntryById } from "@/src/lib/zaivex-matcher";
import { KnowledgeEntry } from "@/src/data/zaivex-knowledge";

interface ZAIVEXChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

// Exactly 8 requested official suggested questions
const INITIAL_SUGGESTED_IDS = [
  "about-01",     // Who is Rayan Zaib?
  "about-02",     // What does Rayan do?
  "medmaster-01", // Tell me about MedMaster AI.
  "arven-01",     // What is ARVÉN?
  "other-01",     // What projects has Rayan built?
  "services-01",  // What services does Rayan offer?
  "collab-01",    // How can I collaborate with Rayan?
  "contact-03",   // How can I contact Rayan?
];

const WELCOME_TEXT =
  "Hey there! I'm ZAIVEX, your digital guide to Rayan Zaib.\nCurious about his projects, ventures, skills, or ideas?\nAsk me anything from my knowledge base. Let's explore!";

function formatTime(): string {
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function ZAIVEXChatWindow({
  isOpen,
  onClose,
}: ZAIVEXChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize with official welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: "welcome-0",
          sender: "zaivex",
          text: WELCOME_TEXT,
          timestamp: formatTime(),
        },
      ]);
    }
  }, [messages.length]);

  // Auto scroll to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 250);
    }
  }, [isOpen]);

  // Handle escape to close
  useEffect(() => {
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Handle Clear Conversation
  const handleClear = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "zaivex",
        text: WELCOME_TEXT,
        timestamp: formatTime(),
      },
    ]);
    setInputValue("");
  };

  // Process User Query
  const handleSend = (textToSend?: string) => {
    const text = (textToSend ?? inputValue).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Subtle simulated typing cadence (250ms - 450ms) for high-end feel
    setTimeout(() => {
      const match = matchQuestion(text);

      let botMsg: ChatMessage;

      if (match.confidence === "high" && match.entry) {
        botMsg = {
          id: `bot-${Date.now()}`,
          sender: "zaivex",
          text: match.entry.answer,
          timestamp: formatTime(),
          actionLink: match.entry.actionLink,
          followUps: match.suggestions,
        };
      } else if (match.confidence === "medium" && match.entry) {
        botMsg = {
          id: `bot-${Date.now()}`,
          sender: "zaivex",
          text: `${match.entry.answer}\n\n(Did you mean one of these specific topics?)`,
          timestamp: formatTime(),
          actionLink: match.entry.actionLink,
          followUps: match.suggestions,
        };
      } else {
        // Honest unknown-question fallback
        botMsg = {
          id: `bot-${Date.now()}`,
          sender: "zaivex",
          text: "I don't have a verified answer to that question yet. Would you like to contact Rayan directly?",
          timestamp: formatTime(),
          isFallback: true,
          followUps: match.suggestions,
        };
      }

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 350);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const initialSuggestions: KnowledgeEntry[] = INITIAL_SUGGESTED_IDS.map((id) =>
    getEntryById(id)
  ).filter((e): e is KnowledgeEntry => Boolean(e));

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="ZAIVEX Digital Intelligence Assistant"
      aria-modal="true"
      className="fixed inset-x-2 bottom-20 sm:inset-auto sm:left-6 sm:bottom-24 z-50 w-auto sm:w-[420px] md:w-[450px] max-h-[85dvh] sm:max-h-[82vh] h-[620px] flex flex-col rounded-3xl bg-[#080D19]/95 border border-[#1E293B] shadow-2xl shadow-black/90 backdrop-blur-2xl overflow-hidden transition-all duration-300 animate-in fade-in zoom-in-95"
    >
      {/* ── HEADER (Aurora Tech) ────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#1E293B] bg-[#101A2D]/85 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <ZAIVEXLogo size={32} glow={false} />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold tracking-tight text-[#F8FAFC]">
                ZAIVEX
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#2563EB]/20 text-[#22D3EE] border border-[#22D3EE]/30 uppercase font-semibold">
                Digital Intelligence
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
              <span>Locally Available · Verified Knowledge</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleClear}
            title="Reset conversation"
            aria-label="Reset conversation"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#22D3EE] hover:bg-white/5 transition-colors active:scale-95"
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close assistant"
            aria-label="Close assistant"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5 transition-colors active:scale-95"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* ── CONVERSATION STREAM ────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 select-text">
        {messages.map((msg) => (
          <ZAIVEXMessage
            key={msg.id}
            message={msg}
            onSelectSuggestion={(q) => handleSend(q)}
            onContactClick={() => {
              onClose();
              window.location.hash = "contact";
            }}
          />
        ))}

        {/* Welcome Suggested Inquiries (Shown only at start) */}
        {messages.length === 1 && (
          <div className="mt-2 pl-9 pr-2">
            <ZAIVEXSuggestions
              suggestions={initialSuggestions}
              onSelect={(q) => handleSend(q)}
              title="Explore Common Inquiries"
            />
          </div>
        )}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center gap-2.5 my-2">
            <ZAIVEXLogo size={26} glow={false} />
            <div className="px-4 py-2.5 rounded-2xl bg-[#101A2D] border border-[#1E293B] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ── TRANSPARENCY & DISCLOSURE STRIP ───────────────────────────── */}
      <div className="px-4 py-1.5 bg-[#080D19] border-t border-[#1E293B] flex items-center justify-between text-[10px] font-mono text-[#94A3B8]">
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={12} className="text-[#22D3EE]" />
          <span>Predefined local verified knowledge</span>
        </div>
        <div className="flex items-center gap-1 text-[#22D3EE]/80">
          <HelpCircle size={11} />
          <span>100 Verified Q&amp;As</span>
        </div>
      </div>

      {/* ── INPUT ROW ─────────────────────────────────────────────────── */}
      <div className="p-3 bg-[#101A2D]/90 border-t border-[#1E293B]">
        <div className="flex items-center gap-2 rounded-2xl bg-[#080D19] border border-[#1E293B] px-3.5 py-2 focus-within:border-[#22D3EE] focus-within:ring-1 focus-within:ring-[#22D3EE]/40 transition-all">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Rayan's ventures, skills, projects..."
            disabled={isTyping}
            className="flex-1 bg-transparent text-[#F8FAFC] placeholder-[#94A3B8]/60 text-xs sm:text-sm outline-none disabled:opacity-50"
            aria-label="Ask ZAIVEX a question"
          />
          <button
            type="button"
            onClick={() => handleSend()}
            disabled={!inputValue.trim() || isTyping}
            aria-label="Send message to ZAIVEX"
            className="p-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-95 active:scale-95 transition-all shadow-md shadow-[#2563EB]/30 shrink-0"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
