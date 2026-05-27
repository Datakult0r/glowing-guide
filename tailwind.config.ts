import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        signal: {
          ink: "#f2f4f8",
          cyan: "#7ad8ff",
          magenta: "#b246ff",
          purple: "#8a30f0",
          success: "#7CFFA0",
          warning: "#FFB347"
        }
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "IBM Plex Mono", "Consolas", "monospace"]
      }
    }
  },
  plugins: []
} satisfies Config;
