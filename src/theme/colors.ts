/**
 * Blush Aura brand color tokens.
 * Never hardcode hex values inside components — import from here.
 */
export const colors = {
  // Brand
  navyDeep: "#071B49",
  navyRoyal: "#102A63",
  burgundy: "#A71925",
  rose: "#D98C96",
  cream: "#FFF9F5",
  gold: "#D4AF37",
  textDark: "#1B1B1B",

  // Derived / semantic
  background: "#FFF9F5",
  surface: "#FFFFFF",
  surfaceMuted: "#F6ECE7",
  primary: "#A71925",
  primaryDark: "#7E121C",
  secondary: "#D4AF37",
  accent: "#D98C96",
  navy: "#071B49",
  navySoft: "#102A63",

  textPrimary: "#1B1B1B",
  textSecondary: "#5B5560",
  textInverse: "#FFF9F5",
  textOnNavy: "#FFF9F5",
  textMuted: "#8A8390",

  border: "#EBDCD6",
  borderGold: "#D4AF37",
  divider: "#EFE2DC",

  success: "#2E7D4F",
  error: "#B3261E",
  warning: "#C77700",

  overlay: "rgba(7, 27, 73, 0.55)",
  white: "#FFFFFF",
  black: "#000000",
  transparent: "transparent",

  // Gradients (used with expo-linear-gradient)
  gradientHero: ["#071B49", "#102A63"] as const,
  gradientGold: ["#D4AF37", "#B8912A"] as const,
  gradientBurgundy: ["#A71925", "#7E121C"] as const,
} as const;

export type ColorToken = keyof typeof colors;
