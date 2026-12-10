import localFont from "next/font/local";

/**
 * The only place the website font is defined.
 * Schibsted Grotesk is a free font (OFL licence) that looks close to ABC Favorit.
 * CSS uses it through var(--font-base), and form controls use `font: inherit`.
 * Requires: npm install @fontsource-variable/schibsted-grotesk
 */
export const baseFont = localFont({
  src: "../node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2",
  variable: "--font-base",
  weight: "400 900",
  style: "normal",
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

/**
 * Display font for headlines, the menu and the logo-style titles.
 * Cormorant Garamond is a free font (OFL licence) with the look of luxury magazines.
 * CSS uses it through var(--font-display).
 * Requires: npm install @fontsource-variable/cormorant-garamond
 */
export const displayFont = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--font-display",
  weight: "300 700",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
