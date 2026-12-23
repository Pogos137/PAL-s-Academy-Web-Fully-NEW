import type { Config } from "tailwindcss";

// Warm neutrals from paper to charcoal, and one accent. Text on `paper` or `sand`
// needs ink-500 or darker to pass WCAG AA. On `ink-800`, use ink-300 or lighter.
const ink = {
  DEFAULT: "#262620",
  50: "#F7F4ED",
  100: "#ECE5D6",
  200: "#D8CEB9",
  300: "#B5A98F",
  400: "#8C806C",
  500: "#6B6253",
  600: "#575043",
  700: "#3D3A31",
  800: "#262620",
  900: "#1B1B16"
};

// Brick red clay. It marks the one thing on a screen that matters: the request
// button, the page you are on, the course you are pointing at.
const clay = { DEFAULT: "#A3452B", 100: "#F0DDD1", 200: "#E9C7B4", 300: "#E0A78E", 400: "#D07A58", 600: "#A3452B", 700: "#84351E" };

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F4ED",
        sand: "#ECE5D6",
        ink,
        clay,

        // Older names, still used by the switched-off student portal and admin
        // console. They point at the current palette so those screens match the
        // site if PORTAL_ENABLED is turned back on. Don't use them in new code.
        ivory: { DEFAULT: "#FFFDF9", 50: "#FFFDF9", 100: "#F7F4ED", 200: "#ECE5D6", 300: "#D8CEB9" },
        gold: {
          DEFAULT: "#A3452B",
          50: "#F0DDD1",
          100: "#F0DDD1",
          200: "#E9C7B4",
          300: "#E0A78E",
          400: "#A3452B",
          500: "#A3452B",
          600: "#84351E",
          700: "#84351E"
        },
        accent: { rose: "#84351E", sage: "#575043" }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        // Headings used to be a serif. The portal still asks for it by name.
        serif: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        math: ["var(--font-math)", "STIX Two Text", "Cambria", "Times New Roman", "serif"]
      },
      letterSpacing: { tightish: "-0.01em", wider2: "0.08em" },
      boxShadow: {
        luxe: "0 8px 24px -12px rgba(38, 38, 32, 0.25)",
        ring: "inset 0 0 0 1px rgba(163, 69, 43, 0.35)"
      },
      keyframes: {
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
