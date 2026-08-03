import type { Config } from "tailwindcss";

/**
 * COLOURS AND FONTS LIVE HERE.
 * Change a hex in `colors` and the whole invitation follows.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F4", // the card
        shell: "#EFEBE3", // the page behind the card
        sand: "#E4DCCE", // the big "one", photo frames
        sage: "#3F5039", // primary green
        pine: "#33422F", // hover / pressed green
        ink: "#201E1D", // text + 2px rules
        brick: "#C2482B", // tiny accent only
      },
      fontFamily: {
        // wired to next/font in app/layout.tsx
        display: ["var(--font-display)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        label: "0.22em",
      },
      keyframes: {
        drift: {
          "0%,100%": { transform: "scale(1.04) translate3d(0,0,0)" },
          "50%": { transform: "scale(1.09) translate3d(0,-1.2%,0)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        drift: "drift 24s ease-in-out infinite",
        fadeUp: "fadeUp 1s cubic-bezier(.22,.61,.36,1) both",
        "fadeUp-delayed": "fadeUp 1s .12s cubic-bezier(.22,.61,.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
