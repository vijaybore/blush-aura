import React from "react";
import { StyleSheet, View } from "react-native";
import ScreenContainer from "@/components/common/ScreenContainer";
import SectionHeader from "@/components/common/SectionHeader";
import ServiceCategoryCard from "@/components/services/ServiceCategoryCard";
import FloatingCTA from "@/components/shared/FloatingCTA";
import { services } from "@/data/services";
import { spacing } from "@/theme/spacing";

export default function ServicesScreen() {
  return (
    <View style={styles.flex}>
      <ScreenContainer contentStyle={styles.content}>
        <SectionHeader
          eyebrow="Our Offerings"
          title="Services"
          subtitle="Choose a category to see the full list of treatments and enquire directly."
        />
        {services.map((category) => (
          <ServiceCategoryCard key={category.id} category={category} />
        ))}
      </ScreenContainer>
      <FloatingCTA />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
});
