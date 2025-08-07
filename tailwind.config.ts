import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:"#f9fbf3",100:"#f2f6e3",200:"#e4e9b9",300:"#dfe9c9",
          400:"#b5d88d",500:"#a7c67b",600:"#8ead68",700:"#6f8a52",
          800:"#556a40",900:"#3c4a2e",
        },
        accent: { 300:"#f2d7a1",500:"#f1a65b",600:"#d98e46" },
        ink: {
          50:"#f8fafc",100:"#f1f5f9",200:"#e2e8f0",300:"#cbd5e1",
          400:"#94a3b8",500:"#64748b",600:"#475569",
          700:"#334155",800:"#1f2937",900:"#0f172a",
        },
      },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
      boxShadow: { soft: "0 8px 30px rgba(0,0,0,0.08)" },
    },
  },
  plugins: [],
};

export default config;
