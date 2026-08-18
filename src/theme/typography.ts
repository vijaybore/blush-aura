/**
 * Centralized typography scale.
 * Do not hardcode font sizes / weights inside components.
 */
export const typography = {
  fontFamily: {
    display: "System",
    body: "System",
  },
  size: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    display: 34,
    hero: 40,
  },
  weight: {
    regular: "400" as const,
    medium: "500" as const,
    semibold: "600" as const,
    bold: "700" as const,
    extrabold: "800" as const,
  },
  lineHeight: {
    tight: 1.15,
    normal: 1.35,
    relaxed: 1.6,
  },
  letterSpacing: {
    tight: -0.3,
    normal: 0,
    wide: 0.6,
    wider: 1.4,
  },
} as const;
