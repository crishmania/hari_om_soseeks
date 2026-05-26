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
        cream: "#F7F3EE",
        sand: "#E8DFD4",
        charcoal: "#1C1917",
        walnut: "#44403C",
        copper: "#B87333",
        sage: "#6B7F6B",
        blush: "#D4A5A5",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, rgba(28,25,23,0.75) 0%, rgba(28,25,23,0.35) 50%, rgba(184,115,51,0.25) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
