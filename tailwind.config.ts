import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#14532d",
          900: "#0b331c",
          950: "#051f12",
        },
        terracotta: {
          50: "#fef6f2",
          100: "#fdeadc",
          200: "#fbd2be",
          300: "#f7b194",
          400: "#f18663",
          500: "#c85a38",
          600: "#b84828",
          700: "#99371d",
          800: "#7d2e1b",
          900: "#67281a",
        },
        cream: {
          50: "#fdfcfb",
          100: "#fbfaf8",
          200: "#f4f1ea",
          300: "#e9e4d9",
          400: "#d8cfbf",
          500: "#beaf97",
        },
        charcoal: {
          DEFAULT: "#18201a",
          muted: "#4e5950",
          subtle: "#829085",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(11, 51, 28, 0.05)",
        card: "0 4px 24px -2px rgba(11, 51, 28, 0.07), 0 1px 3px 0 rgba(0, 0, 0, 0.02)",
        elevated: "0 20px 40px -8px rgba(11, 51, 28, 0.12), 0 8px 16px -4px rgba(11, 51, 28, 0.06)",
        float: "0 24px 48px -12px rgba(11, 51, 28, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
