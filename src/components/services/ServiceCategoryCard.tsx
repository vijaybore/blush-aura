import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";
import { ServiceCategory } from "@/types/service";
import { routes } from "@/constants/routes";

interface ServiceCategoryCardProps {
  category: ServiceCategory;
}

export default function ServiceCategoryCard({ category }: ServiceCategoryCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, shadows.card]}
      activeOpacity={0.9}
      onPress={() => router.push(routes.serviceDetail(category.id))}
      accessibilityRole="button"
      accessibilityLabel={`View ${category.title} services`}
    >
      <View style={styles.iconWrap}>
        <Ionicons
          name={category.icon as keyof typeof Ionicons.glyphMap}
          size={26}
          color={colors.gold}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{category.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {category.shortDescription}
        </Text>
        <Text style={styles.count}>{category.services.length} services</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.navyDeep,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.navySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textInverse,
  },
  description: {
    marginTop: 2,
    fontSize: typography.size.xs,
    color: colors.rose,
    lineHeight: typography.size.xs * typography.lineHeight.normal,
  },
  count: {
    marginTop: spacing.xxs,
    fontSize: typography.size.xs,
    color: colors.gold,
    fontWeight: typography.weight.semibold,
  },
});
