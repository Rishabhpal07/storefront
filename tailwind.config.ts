import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0b5ed7",
          dark: "#0a2a5e",
          navy: "#06265c",
        },
      },
    },
  },
  plugins: [],
};

export default config;
