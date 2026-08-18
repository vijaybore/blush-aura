export { colors } from "./colors";
export { typography } from "./typography";
export { spacing, radius } from "./spacing";
export { shadows } from "@/constants/shadows";

import { colors } from "./colors";
import { typography } from "./typography";
import { spacing, radius } from "./spacing";
import { shadows } from "@/constants/shadows";

export const theme = {
  colors,
  typography,
  spacing,
  radius,
  shadows,
} as const;

export type Theme = typeof theme;
