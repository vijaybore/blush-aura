import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";
import { useWhatsApp } from "@/hooks/useWhatsApp";

/** Sticky floating WhatsApp CTA, positioned bottom-right, non-intrusive to scroll content. */
export default function FloatingCTA() {
  const { isOpening, openGeneral } = useWhatsApp();

  return (
    <TouchableOpacity
      style={[styles.fab, shadows.floating]}
      onPress={openGeneral}
      disabled={isOpening}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel="Book or enquire on WhatsApp"
    >
      <Ionicons name="logo-whatsapp" size={20} color={colors.white} />
      <Text style={styles.label}>Book / Enquire</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: spacing.lg,
    bottom: spacing.xl,
    backgroundColor: "#25D366",
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
  },
  label: {
    marginLeft: spacing.xxs,
    color: colors.white,
    fontSize: typography.size.sm,
    fontWeight: typography.weight.semibold,
  },
});
