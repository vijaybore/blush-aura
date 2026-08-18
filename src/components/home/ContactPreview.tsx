import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";
import { appConfig } from "@/config/appConfig";
import { routes } from "@/constants/routes";
import CustomButton from "@/components/common/CustomButton";

export default function ContactPreview() {
  return (
    <View style={[styles.card, shadows.card]}>
      <View style={styles.row}>
        <Ionicons name="location" size={20} color={colors.primary} />
        <View style={styles.textBlock}>
          <Text style={styles.branchName}>{appConfig.branch.name}</Text>
          <Text style={styles.address}>{appConfig.branch.fullAddress}</Text>
        </View>
      </View>
      <View style={styles.buttonWrapper}>
        <CustomButton
          label="View Contact Details"
          onPress={() => router.push(routes.contact)}
          variant="outline"
          icon="call-outline"
          fullWidth
        />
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
  row: {
    flexDirection: "row",
  },
  textBlock: {
    marginLeft: spacing.sm,
    flex: 1,
  },
  branchName: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
  address: {
    marginTop: spacing.xxs,
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  buttonWrapper: {
    marginTop: spacing.lg,
  },
});
