import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { useWhatsApp } from "@/hooks/useWhatsApp";

interface ServiceListItemProps {
  name: string;
}

/** A single named service row with its own "Enquire Now" WhatsApp action. */
export default function ServiceListItem({ name }: ServiceListItemProps) {
  const { isOpening, openForService } = useWhatsApp();

  return (
    <View style={styles.row}>
      <View style={styles.leading}>
        <Ionicons name="checkmark-circle-outline" size={18} color={colors.primary} />
        <Text style={styles.name}>{name}</Text>
      </View>
      <TouchableOpacity
        onPress={() => openForService(name)}
        disabled={isOpening}
        style={styles.enquireButton}
        accessibilityRole="button"
        accessibilityLabel={`Enquire now about ${name}`}
      >
        <Text style={styles.enquireText}>Enquire Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  leading: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: spacing.sm,
  },
  name: {
    marginLeft: spacing.xs,
    fontSize: typography.size.sm,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  enquireButton: {
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
  },
  enquireText: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
    color: colors.primary,
  },
});
