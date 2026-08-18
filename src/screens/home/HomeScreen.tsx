import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import ScreenContainer from "@/components/common/ScreenContainer";
import SectionHeader from "@/components/common/SectionHeader";
import Header from "@/components/shared/Header";
import HeroBanner from "@/components/home/HeroBanner";
import MembershipCard from "@/components/home/MembershipCard";
import WhyChooseCard from "@/components/home/WhyChooseCard";
import ContactPreview from "@/components/home/ContactPreview";
import FloatingCTA from "@/components/shared/FloatingCTA";
import ServiceCategoryCard from "@/components/services/ServiceCategoryCard";
import CourseCard from "@/components/academy/CourseCard";
import CustomButton from "@/components/common/CustomButton";
import { services } from "@/data/services";
import { courses } from "@/data/courses";
import { whyChooseFeatures } from "@/data/contact";
import { spacing } from "@/theme/spacing";
import { routes } from "@/constants/routes";

export default function HomeScreen() {
  return (
    <View style={styles.flex}>
      <ScreenContainer edges={["top", "left", "right"]}>
        <Header />
        <HeroBanner />

        <View style={styles.section}>
          <SectionHeader
            eyebrow="What We Offer"
            title="Explore Services"
            subtitle="Beauty, makeup, hair & professional training — all in one place."
          />
          {services.map((category) => (
            <ServiceCategoryCard key={category.id} category={category} />
          ))}
        </View>

        <View style={styles.section}>
          <SectionHeader eyebrow="Learn With Us" title="Training Academy" />
          {courses.slice(0, 2).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
          <CustomButton
            label="View All Courses"
            onPress={() => router.push(routes.academy)}
            variant="outline"
            icon="arrow-forward"
            iconPosition="right"
            fullWidth
          />
        </View>

        <View style={styles.section}>
          <SectionHeader eyebrow="Why Blush Aura" title="Why Choose Us" />
          <View style={styles.featureGrid}>
            {whyChooseFeatures.map((feature) => (
              <WhyChooseCard key={feature.id} feature={feature} />
            ))}
          </View>
        </View>

        <View style={styles.sectionNoPadding}>
          <MembershipCard />
        </View>

        <View style={styles.section}>
          <SectionHeader eyebrow="Visit Us" title="Contact & Location" />
          <ContactPreview />
        </View>
      </ScreenContainer>
      <FloatingCTA />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  section: {
    marginTop: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  sectionNoPadding: {
    marginTop: spacing.xxl,
  },
  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
