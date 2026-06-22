import type { Config } from "tailwindcss";

/**
 * BAD INFLUENCE — Tailwind v4.
 * The design system (colors, fonts, type scale, easing) is defined CSS-first
 * in `app/globals.css` via `@theme inline`. This file only declares content
 * sources + editor IntelliSense. Add tokens in globals.css, not here.
 */
export default {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
} satisfies Config;
