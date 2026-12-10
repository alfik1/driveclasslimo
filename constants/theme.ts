/**
 * The only place colours are defined: black, white and gold.
 * Each key becomes a CSS variable: gold -> var(--color-gold)
 * The other names are lighter or darker shades of these three colours.
 */
export const THEME = {
  // Black and its shades
  black: "#000000",
  charcoal: "#111111", // text on white
  graphite: "#1d1d1d", // lines and panels on black
  // Gold and its shades
  gold: "#c9a24b",
  goldDark: "#9c7a2c", // gold text and lines on white
  goldLight: "#e2c982", // hover on black
  // White and its shades
  white: "#ffffff",
  mist: "#f6f6f4", // very light panels
  line: "#e2e2de", // thin lines on white
  grey: "#555555",
  greyLight: "#a8a8a8",
} as const;

const toKebab = (value: string) =>
  value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export const THEME_VARIABLES = Object.fromEntries(
  Object.entries(THEME).map(([key, value]) => [`--color-${toKebab(key)}`, value]),
) as React.CSSProperties;
