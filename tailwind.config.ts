import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "375px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
        "3xl": "1920px",
      },
      colors: {
        bg: {
          primary: "#080D19",
          secondary: "#101A2D",
          card: "#0C1424",
          elevated: "#13213B",
          subtle: "#0F1829",
        },
        aurora: {
          blue: "#2563EB",
          cyan: "#22D3EE",
          violet: "#8B5CF6",
          navy: "#080D19",
          border: "#1E293B",
          glow: "rgba(37, 99, 235, 0.25)",
        },
        primary: {
          accent: "#2563EB",
          glow: "rgba(37, 99, 235, 0.35)",
        },
        secondary: {
          accent: "#22D3EE",
        },
        highlight: {
          purple: "#8B5CF6",
        },
        text: {
          primary: "#F8FAFC",
          secondary: "#94A3B8",
          muted: "#94A3B8",
          dim: "#64748B",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          graphite: "#1E293B",
          glow: "rgba(34, 211, 238, 0.3)",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        display: [
          "Space Grotesk",
          "Inter",
          "sans-serif",
        ],
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "pulse-subtle": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "marquee": "marquee 28s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
