import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF2D78",
          hover: "#E6005F",
          light: "#FFF0F5",
          border: "#FFD6E7",
        },
        dark: "#0A0A0A",
        ink: {
          900: "#111111",
          800: "#1A1A1A",
          600: "#4A4A4A",
          400: "#9A9A9A",
          100: "#F5F5F5",
        },
        success: "#12B76A",
        danger: "#F04438",
        warning: "#F79009",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 60px rgba(0, 0, 0, 0.24)",
        primary: "0 20px 48px rgba(255, 45, 120, 0.22)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};

export default config;
