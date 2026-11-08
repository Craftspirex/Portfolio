"use client";

import { useState, useEffect, useRef, KeyboardEvent } from "react";

type Line = { type: "input" | "output" | "error"; text: string };

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  rayan --skills      → View technical capabilities & stack",
    "  rayan --status      → Current availability & location",
    "  rayan --contact     → Ways to collaborate & get in touch",
    "  clear               → Reset terminal screen",
  ],
  "rayan --skills": [
    "┌─ TECHNICAL CAPABILITIES ──────────────────────────────┐",
    "│  Frontend    │ Next.js 14, React 18, TypeScript, Redux │",
    "│  Motion & 3D │ Framer Motion, Three.js, Canvas, WebGL  │",
    "│  Styling     │ Tailwind CSS, Responsive & Mobile UI    │",
    "│  Backend     │ Node.js, Supabase, PostgreSQL, REST     │",
    "│  eCommerce   │ Shopify, Liquid, Storefront API         │",
    "│  AI Workflows│ Local Vector Search, ZAIVEX Architecture│",
    "└────────────────────────────────────────────────────────┘",
  ],
  "rayan --status": [
    "┌─ CURRENT STATUS ──────────────────────────────────────┐",
    "│  Availability  │ Open to select projects & ventures     │",
    "│  Base          │ Karachi, Pakistan 🇵🇰                  │",
    "│  Brand         │ ARVÉN Venture Lab                      │",
    "│  Response Time │ Typically within 24 hours              │",
    "└────────────────────────────────────────────────────────┘",
  ],
  "rayan --contact": [
    "┌─ GET IN TOUCH ────────────────────────────────────────┐",
    "│  LinkedIn  │ linkedin.com/in/rayan-zaib-225b5a328/    │",
    "│  Portfolio │ rayanzaib.vercel.app                     │",
    "│  Form      │ Jump to #contact section below            │",
    "└────────────────────────────────────────────────────────┘",
  ],
};

const WELCOME: Line[] = [
  { type: "output", text: "ARVÉN Terminal v1.0 [Interactive Portfolio Shell]" },
  { type: "output", text: 'Type "help" to see available commands or click the prompts below.' },
  { type: "output", text: "" },
];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(WELCOME);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const execute = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const newLines: Line[] = [{ type: "input", text: `> ${trimmed}` }];

    if (lower === "clear") {
      setLines(WELCOME);
      setInput("");
      return;
    }

    const matchKey = Object.keys(COMMANDS).find((k) => k.toLowerCase() === lower);

    if (matchKey) {
      COMMANDS[matchKey].forEach((line) => {
        newLines.push({ type: "output", text: line });
      });
    } else {
      newLines.push({
        type: "error",
        text: `Command not recognized: "${trimmed}". Type "help" for a list of commands.`,
      });
    }

    newLines.push({ type: "output", text: "" });
    setLines((prev) => [...prev, ...newLines]);
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);
    setInput("");
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      execute(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = Math.max(historyIdx - 1, -1);
      setHistoryIdx(nextIdx);
      setInput(nextIdx === -1 ? "" : history[nextIdx] ?? "");
    }
  };

  return (
    <div
      className="rounded-xl overflow-hidden border border-[#1E293B] bg-[#080D19] shadow-2xl shadow-black/70 font-mono text-xs cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 border-b border-[#1E293B] bg-[#101A2D]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#22D3EE]/80" />
          <span className="ml-1 sm:ml-2 text-[#94A3B8] text-[10px] sm:text-[11px] tracking-wider">
            rayan@arven-os:~$
          </span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2">
          {["rayan --skills", "rayan --status"].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                execute(preset);
              }}
              className="hidden sm:inline-block px-2 py-0.5 rounded bg-white/[0.04] hover:bg-[#2563EB]/20 hover:text-[#22D3EE] text-[#94A3B8] text-[10px] transition-colors border border-white/[0.05]"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Output */}
      <div className="p-3 sm:p-4 min-h-[160px] max-h-[260px] overflow-y-auto space-y-1 select-text">
        {lines.map((line, i) => (
          <div
            key={i}
            className={
              line.type === "input"
                ? "text-[#22D3EE] font-semibold"
                : line.type === "error"
                ? "text-[#FF6B6B]"
                : "text-[#F8FAFC]"
            }
          >
            {line.text || <span>&nbsp;</span>}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input prompt */}
      <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 border-t border-[#1E293B] bg-[#0C1424]">
        <span className="text-[#22D3EE] font-bold">❯</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          className="flex-1 bg-transparent text-[#F8FAFC] outline-none placeholder-[#64748B] text-xs font-mono"
          placeholder='Try typing "rayan --skills" or "help"'
          autoComplete="off"
          spellCheck={false}
          aria-label="Terminal command input"
        />
        <span className="text-[#22D3EE] animate-pulse">▋</span>
      </div>
    </div>
  );
}
