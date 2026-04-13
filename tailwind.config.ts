import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./hooks/**/*.{ts,tsx}"],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1d4ed8",
          50: "#eff6ff",
          100: "#dbeafe",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          900: "#1e3a8a"
        },
        secondary: {
          DEFAULT: "#0f766e",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0f766e"
        },
        ink: "#0f172a",
        surface: "#ffffff",
        elevated: "#f8fbff",
        sand: "#f4f8fc"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"]
      },
      boxShadow: {
        glow: "0 18px 45px rgba(37, 99, 235, 0.16)",
        card: "0 22px 60px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(circle at 12% 18%, rgba(37, 99, 235, 0.12), transparent 32%), radial-gradient(circle at 84% 12%, rgba(20, 184, 166, 0.12), transparent 26%), linear-gradient(180deg, #fafcff 0%, #eef4f9 54%, #e7eef6 100%)",
        "grid-fade":
          "linear-gradient(rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.05) 1px, transparent 1px)"
      },
      backgroundSize: {
        grid: "32px 32px"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        rise: "rise 0.5s ease-out forwards"
      }
    }
  },
  plugins: [require("@tailwindcss/typography")]
};

export default config;
