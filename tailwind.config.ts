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
        burgundy: {
          DEFAULT: "#590C13",
          deep: "#42070D",
          darker: "#36050A",
          soft: "#6E131B",
          muted: "rgba(89, 12, 19, 0.78)",
        },
        cream: {
          DEFAULT: "#F5E69A",
          accent: "#EAD67A",
          soft: "#FAF0BC",
          muted: "rgba(245, 230, 154, 0.78)",
        },
      },
      fontFamily: {
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        editorial: "-0.03em",
        micro: "0.18em",
      },
      animation: {
        "spin-slow": "spin 18s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
