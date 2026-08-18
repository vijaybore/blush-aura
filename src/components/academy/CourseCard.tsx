import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";
import { Course } from "@/types/course";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import CustomButton from "@/components/common/CustomButton";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { isOpening, openForCourse } = useWhatsApp();

  return (
    <View style={[styles.card, shadows.card]}>
      <View style={styles.headerRow}>
        <View style={styles.iconWrap}>
          <Ionicons
            name={course.icon as keyof typeof Ionicons.glyphMap}
            size={22}
            color={colors.gold}
          />
        </View>
        {course.certified ? (
          <View style={styles.badge}>
            <Ionicons name="ribbon" size={12} color={colors.gold} />
            <Text style={styles.badgeText}>Certified</Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.name}>{course.name}</Text>
      <Text style={styles.description}>{course.description}</Text>

      <View style={styles.buttonWrapper}>
        <CustomButton
          label="Enquire Now"
          onPress={() => openForCourse(course.name)}
          variant="secondary"
          icon="logo-whatsapp"
          loading={isOpening}
          fullWidth
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.navyDeep,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.navySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(212,175,55,0.15)",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  badgeText: {
    marginLeft: 4,
    fontSize: typography.size.xs,
    fontWeight: typography.weight.semibold,
    color: colors.gold,
  },
  name: {
    marginTop: spacing.md,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textInverse,
  },
  description: {
    marginTop: spacing.xxs,
    fontSize: typography.size.sm,
    color: colors.rose,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  buttonWrapper: {
    marginTop: spacing.md,
    borderColor: colors.gold,
  },
});
