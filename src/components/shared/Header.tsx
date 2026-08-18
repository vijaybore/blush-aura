import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { spacing } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { appConfig } from "@/config/appConfig";

export default function Header() {
  return (
    <View style={styles.container} accessibilityRole="header">
      <View style={styles.crownBadge}>
        <Ionicons name="sparkles" size={18} color={colors.gold} />
      </View>
      <View>
        <Text style={styles.brandName}>{appConfig.brand.name}</Text>
        <Text style={styles.brandSubtitle}>{appConfig.brand.subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.background,
  },
  crownBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.navyDeep,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.sm,
  },
  brandName: {
    fontSize: typography.size.xl,
    fontWeight: typography.weight.extrabold,
    color: colors.navyDeep,
    letterSpacing: typography.letterSpacing.tight,
  },
  brandSubtitle: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wider,
    marginTop: 1,
  },
});
