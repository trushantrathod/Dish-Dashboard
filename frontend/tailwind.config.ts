import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.10)",
        glow: "0 24px 70px rgba(245, 158, 11, 0.24)"
      },
      colors: {
        ink: "#0F172A",
        muted: "#64748B",
        saffron: "#F59E0B",
        basil: "#10B981",
        tomato: "#EF4444",
        porcelain: "#F8FAFC"
      },
      keyframes: {
        gradientFlow: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" }
        },
        floatPanel: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" }
        }
      },
      animation: {
        "gradient-flow": "gradientFlow 12s ease infinite",
        shimmer: "shimmer 1.8s infinite",
        "float-panel": "floatPanel 8s ease-in-out infinite"
      }
    }
  },
  plugins: []
} satisfies Config;
