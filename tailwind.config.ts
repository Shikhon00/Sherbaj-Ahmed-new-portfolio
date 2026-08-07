import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#00d9f5",
          soft: "#6fe9ff",
          dim: "#00a4b8",
        },
        secondary: "#8b2dff",
        dark: {
          DEFAULT: "#030304",
          alt: "#050507",
          deep: "#010102",
        },
        card: {
          DEFAULT: "#0e0e18",
          hover: "#161628",
        },
        borderc: "#1e1e32",
        body: "#c7c9de",
        muted: "#82849e",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        pulseGlow: {
          "0%": { boxShadow: "0 0 25px rgba(0, 217, 245, 0.65)" },
          "100%": {
            boxShadow: "0 0 55px rgba(0, 217, 245, 1), 0 0 90px rgba(139, 45, 255, 0.6)",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-15px)" },
        },
        floatParticle: {
          "0%": { transform: "translateY(0) translateX(0)", opacity: "0" },
          "10%": { opacity: "0.9" },
          "50%": { transform: "translateY(-80px) translateX(25px)" },
          "90%": { opacity: "0.2" },
          "100%": { transform: "translateY(-160px) translateX(-25px)", opacity: "0" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(3%, -4%) scale(1.08)" },
          "66%": { transform: "translate(-3%, 3%) scale(0.95)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.55", filter: "drop-shadow(0 0 2px rgba(0,217,245,0.4))" },
          "50%": { opacity: "1", filter: "drop-shadow(0 0 10px rgba(0,217,245,0.9))" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 18px 2px rgba(0,217,245,0.35)" },
          "50%": { boxShadow: "0 0 34px 8px rgba(0,217,245,0.65)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2s infinite alternate",
        float: "float 6s ease-in-out infinite",
        floatParticle: "floatParticle linear infinite",
        drift: "drift 16s ease-in-out infinite",
        breathe: "breathe 2.6s ease-in-out infinite",
        glowPulse: "glowPulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
