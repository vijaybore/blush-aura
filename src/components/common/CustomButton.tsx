import React from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";

export type ButtonVariant = "primary" | "secondary" | "outline" | "whatsapp" | "ghost";

interface CustomButtonProps {
  label: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: ButtonVariant;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: "left" | "right";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  accessibilityLabel?: string;
}

const variantStyles: Record<ButtonVariant, { background: string; text: string; border?: string }> = {
  primary: { background: colors.primary, text: colors.textInverse },
  secondary: { background: colors.gold, text: colors.navyDeep },
  outline: { background: colors.transparent, text: colors.navyDeep, border: colors.navyDeep },
  whatsapp: { background: "#25D366", text: colors.white },
  ghost: { background: colors.transparent, text: colors.primary },
};

export default function CustomButton({
  label,
  onPress,
  variant = "primary",
  icon,
  iconPosition = "left",
  loading = false,
  disabled = false,
  fullWidth = false,
  accessibilityLabel,
}: CustomButtonProps) {
  const style = variantStyles[variant];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled }}
      style={[
        styles.base,
        { backgroundColor: style.background, borderColor: style.border ?? "transparent" },
        style.border ? styles.bordered : shadows.soft,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={style.text} />
        ) : (
          <>
            {icon && iconPosition === "left" && (
              <Ionicons name={icon} size={18} color={style.text} style={styles.iconLeft} />
            )}
            <Text style={[styles.label, { color: style.text }]} numberOfLines={1}>
              {label}
            </Text>
            {icon && iconPosition === "right" && (
              <Ionicons name={icon} size={18} color={style.text} style={styles.iconRight} />
            )}
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },
  bordered: {
    borderWidth: 1.5,
  },
  fullWidth: {
    width: "100%",
  },
  disabled: {
    opacity: 0.55,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.semibold,
    letterSpacing: typography.letterSpacing.normal,
  },
  iconLeft: {
    marginRight: spacing.xs,
  },
  iconRight: {
    marginLeft: spacing.xs,
  },
});
