import { Platform } from "react-native";
import { colors } from "@/theme/colors";

/**
 * Centralized elevation/shadow presets.
 * Do not hardcode shadow values inside components.
 */
export const shadows = {
  card: Platform.select({
    ios: {
      shadowColor: colors.navyDeep,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.1,
      shadowRadius: 14,
    },
    android: {
      elevation: 5,
    },
    default: {},
  }),
  soft: Platform.select({
    ios: {
      shadowColor: colors.navyDeep,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 6,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),
  floating: Platform.select({
    ios: {
      shadowColor: colors.burgundy,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
  gold: Platform.select({
    ios: {
      shadowColor: colors.gold,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
    },
    android: {
      elevation: 4,
    },
    default: {},
  }),
} as const;
