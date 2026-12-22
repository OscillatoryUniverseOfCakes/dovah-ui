import localFont from "next/font/local";

const futuraBold = localFont({
  src: "./assets/fonts/Futura Condensed Bold.ttf",
  weight: "700",
  variable: "--dov-font-display",
});

const futuraMedium = localFont({
  src: "./assets/fonts/Futura Condensed Medium.ttf",
  weight: "500",
  variable: "--dov-font-cond",
});

const futuraLight = localFont({
  src: "./assets/fonts/Futura Condensed Light.ttf",
  weight: "300",
  variable: "--dov-font-serif",
});

/**
 * Font variables for the Dovah design system. The UI speaks Futura
 * Condensed — the same typeface as the game's interface: Bold for engraved
 * headers, Medium for labels and numbers, Light for long text.
 *
 * Next.js specific: uses `next/font/local` and ships the three TTFs inside
 * the registry base (components/dovah/assets/fonts). In plain React / Vite /
 * Remix / Astro / Electron, self-host the TTFs and point the CSS variables
 * at the family instead:
 *
 *   --dov-font-display: "Futura Condensed", sans-serif;
 *   --dov-font-cond: "Futura Condensed", sans-serif;
 *   --dov-font-serif: "Futura Condensed", sans-serif;
 *
 * License: the Futura Condensed TTFs are Adobe System fonts bundled with the
 * interface assets; swap them for a licensed equivalent in commercial work.
 */
export const dovFontVariables = `${futuraBold.variable} ${futuraMedium.variable} ${futuraLight.variable}`;