import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { typography } from "@/theme/typography";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  return (
    <View style={[styles.container, align === "center" && styles.center]}>
      {eyebrow ? (
        <Text style={[styles.eyebrow, align === "center" && styles.textCenter]}>
          {eyebrow.toUpperCase()}
        </Text>
      ) : null}
      <Text style={[styles.title, align === "center" && styles.textCenter]}>{title}</Text>
      {subtitle ? (
        <Text style={[styles.subtitle, align === "center" && styles.textCenter]}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  center: {
    alignItems: "center",
  },
  eyebrow: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wider,
    marginBottom: spacing.xxs,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
    letterSpacing: typography.letterSpacing.tight,
  },
  subtitle: {
    marginTop: spacing.xxs,
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  textCenter: {
    textAlign: "center",
  },
});
