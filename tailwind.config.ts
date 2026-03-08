import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--bg-primary)",
        secondary: "var(--bg-secondary)",
        accent: "var(--bg-accent)",
        "accent-light": "var(--bg-accent-light)",
        "accent-dark": "var(--bg-accent-dark)",
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-on-accent": "var(--text-on-accent)",
        border: "var(--border)",
        highlight: "var(--highlight)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "hero": "clamp(3rem, 8vw, 7rem)",
        "section": "clamp(2rem, 4vw, 3.5rem)",
      },
      borderRadius: {
        "editorial": "12px",
        "editorial-lg": "20px",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(44, 44, 44, 0.06)",
        "soft-lg": "0 8px 32px rgba(44, 44, 44, 0.08)",
        accent: "0 4px 20px rgba(107, 127, 78, 0.2)",
      },
      backdropBlur: {
        nav: "12px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
