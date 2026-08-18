import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenContainer from "@/components/common/ScreenContainer";
import SectionHeader from "@/components/common/SectionHeader";
import ContactCard from "@/components/shared/ContactCard";
import CustomButton from "@/components/common/CustomButton";
import { useWhatsApp } from "@/hooks/useWhatsApp";
import { useCall } from "@/hooks/useCall";
import { useMaps } from "@/hooks/useMaps";
import { appConfig } from "@/config/appConfig";
import { colors } from "@/theme/colors";
import { spacing, radius } from "@/theme/spacing";
import { typography } from "@/theme/typography";
import { shadows } from "@/constants/shadows";

export default function ContactScreen() {
  const { isOpening, openGeneral } = useWhatsApp();
  const { isCalling, call } = useCall();
  const { isOpening: isOpeningMaps, getDirections } = useMaps();

  return (
    <ScreenContainer contentStyle={styles.content}>
      <SectionHeader
        eyebrow="Get In Touch"
        title="Contact for an Appointment"
        subtitle="We're happy to answer questions and help you book your visit."
      />

      <ContactCard />

      <View style={styles.actions}>
        <CustomButton
          label="WhatsApp"
          onPress={openGeneral}
          variant="whatsapp"
          icon="logo-whatsapp"
          loading={isOpening}
          fullWidth
        />
        <View style={styles.spacer} />
        <CustomButton
          label="Call Now"
          onPress={call}
          variant="primary"
          icon="call"
          loading={isCalling}
          fullWidth
        />
        <View style={styles.spacer} />
        <CustomButton
          label="Get Directions"
          onPress={getDirections}
          variant="outline"
          icon="navigate"
          loading={isOpeningMaps}
          fullWidth
        />
      </View>

      <View style={styles.branchCard}>
        <View style={styles.branchHeader}>
          <Ionicons name="location" size={20} color={colors.primary} />
          <Text style={styles.branchName}>{appConfig.branch.name}</Text>
        </View>
        {appConfig.branch.addressLines.map((line) => (
          <Text key={line} style={styles.addressLine}>
            {line}
          </Text>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  actions: {
    marginTop: spacing.xl,
  },
  spacer: {
    height: spacing.sm,
  },
  branchCard: {
    marginTop: spacing.xl,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.soft,
  },
  branchHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  branchName: {
    marginLeft: spacing.xs,
    fontSize: typography.size.md,
    fontWeight: typography.weight.bold,
    color: colors.textPrimary,
  },
  addressLine: {
    fontSize: typography.size.sm,
    color: colors.textSecondary,
    lineHeight: typography.size.sm * typography.lineHeight.relaxed,
  },
});
