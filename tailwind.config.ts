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
        brand: {
          deep: "#07492A",
          forest: "#0B4A3A",
          emerald: "#27B573",
          lime: "#D2E023",
          dark: "#042B18",
        },
        surface: {
          blush: "#FFF4F1",
          cream: "#FBF8F3",
          card: "#FFFFFF",
          muted: "#F5F5F0",
        },
        badge: {
          bestseller: "#FFD21F",
          discount: "#D93636",
          organic: "#3FB8B5",
        },
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "sans-serif"],
        body: ["var(--font-outfit)", "sans-serif"],
        sans: ["var(--font-outfit)", "sans-serif"],
      },
      borderRadius: {
        "24": "24px",
        "32": "32px",
        "40": "40px",
      },
      boxShadow: {
        elevated: "0 20px 40px -15px rgba(7, 73, 42, 0.12)",
        product: "0 25px 50px -12px rgba(0, 0, 0, 0.18)",
        floating: "0 30px 60px -15px rgba(7, 73, 42, 0.25)",
      },
      animation: {
        "float-gentle": "float 6s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(1.5deg)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
