import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";
import { appConfig } from "@/config/appConfig";

export default function ContactCard() {
  return (
    <View style={[styles.card, shadows.card]}>
      <Text style={styles.label}>{appConfig.contact.contactPersonLabel}</Text>
      <View style={styles.row}>
        <Ionicons name="person-circle" size={22} color={colors.primary} />
        <Text style={styles.name}>{appConfig.contact.contactPersonName}</Text>
      </View>
      <View style={styles.row}>
        <Ionicons name="call" size={18} color={colors.textSecondary} />
        <Text style={styles.phone}>M: {appConfig.contact.phoneNumber}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  label: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wide,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  name: {
    marginLeft: spacing.xs,
    fontSize: typography.size.lg,
    fontWeight: typography.weight.semibold,
    color: colors.textPrimary,
  },
  phone: {
    marginLeft: spacing.xs,
    fontSize: typography.size.md,
    color: colors.textSecondary,
  },
});
