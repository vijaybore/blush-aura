import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import ScreenContainer from "@/components/common/ScreenContainer";
import SectionHeader from "@/components/common/SectionHeader";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import { membershipBenefits } from "@/data/membership";
import { appConfig } from "@/config/appConfig";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";

export default function MembershipScreen() {
  return (
    <ScreenContainer contentStyle={styles.content}>
      <LinearGradient
        colors={colors.gradientBurgundy}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.banner, shadows.card]}
      >
        <Ionicons name="ribbon" size={30} color={colors.gold} />
        <Text style={styles.title}>{appConfig.membership.title}</Text>
        <Text style={styles.highlight}>{appConfig.membership.highlight}</Text>
      </LinearGradient>

      <View style={styles.section}>
        <SectionHeader eyebrow="Member Benefits" title="What You Get" />
        {membershipBenefits.map((benefit) => (
          <View key={benefit.id} style={[styles.benefitCard, shadows.soft]}>
            <View style={styles.iconWrap}>
              <Ionicons
                name={benefit.icon as keyof typeof Ionicons.glyphMap}
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.benefitText}>
              <Text style={styles.benefitTitle}>{benefit.title}</Text>
              <Text style={styles.benefitDescription}>{benefit.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.ctaWrapper}>
        <WhatsAppButton label="Join / Enquire Now" isMembership fullWidth />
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
  },
  highlight: {
    marginTop: spacing.xxs,
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.extrabold,
    color: colors.gold,
    letterSpacing: typography.letterSpacing.tight,
  },
  section: {
    marginTop: spacing.xxl,
  },
  benefitCard: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    alignItems: "center",
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  benefitText: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
  benefitDescription: {
    marginTop: 2,
    fontSize: typography.size.sm,
    color: colors.textSecondary,
  },
  ctaWrapper: {
    marginTop: spacing.xl,
  },
});
