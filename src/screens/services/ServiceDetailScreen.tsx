import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import ScreenContainer from "@/components/common/ScreenContainer";
import ErrorState from "@/components/common/ErrorState";
import ServiceListItem from "@/components/services/ServiceListItem";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import { getServiceById } from "@/data/services";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";

interface ServiceDetailScreenProps {
  serviceId: string;
}

export default function ServiceDetailScreen({ serviceId }: ServiceDetailScreenProps) {
  const category = getServiceById(serviceId);

  if (!category) {
    return (
      <ScreenContainer>
        <ErrorState
          title="Service Not Found"
          description="We couldn't find that service category."
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer contentStyle={styles.content}>
      <LinearGradient
        colors={colors.gradientHero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.banner, shadows.card]}
      >
        <View style={styles.iconWrap}>
          <Ionicons
            name={category.icon as keyof typeof Ionicons.glyphMap}
            size={28}
            color={colors.gold}
          />
        </View>
        <Text style={styles.title}>{category.title}</Text>
        <Text style={styles.description}>{category.description}</Text>
      </LinearGradient>

      <View style={styles.benefitsCard}>
        <Text style={styles.sectionLabel}>Why Choose This</Text>
        {category.benefits.map((benefit) => (
          <View key={benefit} style={styles.benefitRow}>
            <Ionicons name="star" size={14} color={colors.gold} />
            <Text style={styles.benefitText}>{benefit}</Text>
          </View>
        ))}
      </View>

      <View style={styles.listCard}>
        <Text style={styles.sectionLabel}>Complete Service List</Text>
        {category.services.map((service) => (
          <ServiceListItem key={service} name={service} />
        ))}
      </View>

      <View style={styles.ctaWrapper}>
        <WhatsAppButton label="Enquire on WhatsApp" serviceName={category.title} fullWidth />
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
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.navySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.size.xxl,
    fontWeight: typography.weight.extrabold,
    color: colors.textInverse,
    letterSpacing: typography.letterSpacing.tight,
  },
  description: {
    marginTop: spacing.sm,
    fontSize: typography.size.sm,
    color: colors.rose,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
  benefitsCard: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionLabel: {
    fontSize: typography.size.xs,
    fontWeight: typography.weight.bold,
    color: colors.primary,
    letterSpacing: typography.letterSpacing.wide,
    marginBottom: spacing.sm,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  benefitText: {
    marginLeft: spacing.xs,
    fontSize: typography.size.sm,
    color: colors.textPrimary,
  },
  listCard: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  ctaWrapper: {
    marginTop: spacing.xl,
  },
});
