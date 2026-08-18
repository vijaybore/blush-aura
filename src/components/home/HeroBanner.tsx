import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";
import { appConfig } from "@/config/appConfig";
import { routes } from "@/constants/routes";
import CustomButton from "@/components/common/CustomButton";
import WhatsAppButton from "@/components/shared/WhatsAppButton";

export default function HeroBanner() {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={colors.gradientHero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, shadows.card]}
      >
        <View style={styles.goldLine} />
        <Text style={styles.headline}>{appConfig.brand.tagline}</Text>
        <Text style={styles.subtext}>{appConfig.brand.statement}</Text>

        <View style={styles.actions}>
          <View style={styles.actionButton}>
            <CustomButton
              label="Explore Services"
              onPress={() => router.push(routes.services)}
              variant="secondary"
              icon="arrow-forward"
              iconPosition="right"
            />
          </View>
          <View style={styles.actionButton}>
            <WhatsAppButton label="WhatsApp Us" />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xs,
  },
  card: {
    borderRadius: radius.xl,
    padding: spacing.xl,
    overflow: "hidden",
  },
  goldLine: {
    width: 44,
    height: 3,
    backgroundColor: colors.gold,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
  },
  headline: {
    fontSize: typography.size.display,
    fontWeight: typography.weight.extrabold,
    color: colors.textInverse,
    lineHeight: typography.size.display * typography.lineHeight.tight,
    letterSpacing: typography.letterSpacing.tight,
  },
  subtext: {
    marginTop: spacing.sm,
    fontSize: typography.size.md,
    color: colors.rose,
    lineHeight: typography.size.md * typography.lineHeight.relaxed,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: spacing.xl,
    gap: spacing.sm,
  },
  actionButton: {
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
});
