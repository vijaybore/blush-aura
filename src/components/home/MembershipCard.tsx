import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";
import { appConfig } from "@/config/appConfig";
import { membershipBenefits } from "@/data/membership";
import WhatsAppButton from "@/components/shared/WhatsAppButton";

export default function MembershipCard() {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={colors.gradientBurgundy}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, shadows.card]}
      >
        <Text style={styles.eyebrow}>{appConfig.membership.promoTitle}</Text>
        <Text style={styles.highlight}>{appConfig.membership.highlight}</Text>

        <View style={styles.benefitList}>
          {membershipBenefits.slice(0, 4).map((benefit) => (
            <View key={benefit.id} style={styles.benefitRow}>
              <Ionicons name="checkmark-circle" size={16} color={colors.gold} />
              <Text style={styles.benefitText}>{benefit.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.ctaWrapper}>
          <WhatsAppButton label="Enquire on WhatsApp" isMembership />
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
  },
  card: {
    borderRadius: radius.xl,
    padding: spacing.xl,
  },
  eyebrow: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.rose,
    letterSpacing: typography.letterSpacing.wider,
  },
  highlight: {
    marginTop: spacing.xxs,
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.extrabold,
    color: colors.gold,
    letterSpacing: typography.letterSpacing.tight,
  },
  benefitList: {
    marginTop: spacing.lg,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  benefitText: {
    marginLeft: spacing.xs,
    fontSize: typography.size.sm,
    color: colors.textInverse,
  },
  ctaWrapper: {
    marginTop: spacing.lg,
    alignSelf: "flex-start",
  },
});
