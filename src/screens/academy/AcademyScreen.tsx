import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import ScreenContainer from "@/components/common/ScreenContainer";
import SectionHeader from "@/components/common/SectionHeader";
import CourseCard from "@/components/academy/CourseCard";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import { courses } from "@/data/courses";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";

export default function AcademyScreen() {
  return (
    <ScreenContainer contentStyle={styles.content}>
      <LinearGradient
        colors={colors.gradientHero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.banner, shadows.card]}
      >
        <Ionicons name="school" size={28} color={colors.gold} />
        <Text style={styles.title}>Professional Beauty Training Academy</Text>
        <Text style={styles.subtitle}>
          Government-recognized certification programs taught by industry experts.
        </Text>
      </LinearGradient>

      <View style={styles.section}>
        <SectionHeader eyebrow="Our Courses" title="Choose a Course" />
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </View>

      <View style={styles.ctaWrapper}>
        <WhatsAppButton label="Enquire About Courses" fullWidth />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  banner: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: "flex-start",
  },
  title: {
    marginTop: spacing.sm,
    fontSize: typography.size.xl,
    fontWeight: typography.weight.bold,
    color: colors.textInverse,
    lineHeight: typography.size.xl * typography.lineHeight.tight,
  },
  subtitle: {
    marginTop: spacing.xs,
    fontSize: typography.size.sm,
    color: colors.rose,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  section: {
    marginTop: spacing.xxl,
  },
  ctaWrapper: {
    marginTop: spacing.md,
  },
});
