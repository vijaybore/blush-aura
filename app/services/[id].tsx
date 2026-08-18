import React from "react";
import { useLocalSearchParams } from "expo-router";
import ServiceDetailScreen from "@/screens/services/ServiceDetailScreen";

export default function ServiceDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ServiceDetailScreen serviceId={id} />;
}
