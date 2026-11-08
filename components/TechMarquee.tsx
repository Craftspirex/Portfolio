"use client";

const ITEMS = [
  "Next.js",
  "TypeScript",
  "Three.js",
  "AI Workflows",
  "Shopify",
  "Tailwind CSS",
  "Supabase",
  "React",
  "Framer Motion",
  "Vercel",
];

const SEP = "✦";

export default function TechMarquee() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden py-3.5 sm:py-4 border-y border-[#1E293B] bg-[#0C1424]/80 backdrop-blur-md select-none group"
      aria-label="Technology stack"
    >
      {/* Edge gradient masks for seamless overflow fade */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-28 md:w-36 bg-gradient-to-r from-[#080D19] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-28 md:w-36 bg-gradient-to-l from-[#080D19] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {repeated.map((item, i) => (
          <div key={i} className="flex items-center gap-5 sm:gap-8 mx-2.5 sm:mx-4">
            <span className="text-[11px] sm:text-xs md:text-sm font-mono font-medium tracking-wider text-[#94A3B8] uppercase group-hover:text-white transition-colors">
              {item}
            </span>
            <span className="text-[#22D3EE] text-[9px] sm:text-xs">{SEP}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
