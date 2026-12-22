import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#F5F8F0",
        surface: "#FFFFFF",
        dark: "#16241B",
        "dark-2": "#1F3327",
        ink: "#1E2A22",
        muted: "#6E7F70",
        line: "#D8E0D2",
        forest: "#2F6B45",
        leaf: "#57A960",
        lime: "#C9F26A",
        coral: "#FF8A5B",
        sun: "#FFC24B",
        "on-dark": "#DCE7D6",
        "on-dark-muted": "#8FA98F",
        chip: "#E4EDD8",
        "chip-soft": "#EEF3E7",
        "line-dark": "#3B5A45",
        "line-dark-2": "#33503C",
        "card-dark": "#24392B",
        "card-dark-2": "#2B4433",
        "footer-muted": "#5C7A63",
      },
      fontFamily: {
        display: ["var(--font-pixel)", "system-ui", "sans-serif"],
        label: ["var(--font-silkscreen)", "system-ui", "sans-serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        pixel: "4px 4px 0 #0B120D",
        "pixel-sm": "3px 3px 0 #0B120D",
        card: "4px 4px 0 #DDE5D4",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
