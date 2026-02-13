import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "barber-black": "#0a0a0a",
        "barber-dark": "#111111",
        "barber-white": "#ededed",
        "barber-gold": "#c5a059",
        "barber-goldHover": "#ddb678",
        "barber-muted": "#b3b3b3",
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        playfair: ["var(--font-playfair)", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
