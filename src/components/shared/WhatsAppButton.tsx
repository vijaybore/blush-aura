import React from "react";
import CustomButton from "@/components/common/CustomButton";
import { useWhatsApp } from "@/hooks/useWhatsApp";

interface WhatsAppButtonProps {
  label?: string;
  serviceName?: string;
  courseName?: string;
  isMembership?: boolean;
  fullWidth?: boolean;
}

/**
 * Reusable WhatsApp CTA. Pass one of serviceName / courseName / isMembership
 * to send a context-specific pre-filled message; otherwise sends the
 * general enquiry message.
 */
export default function WhatsAppButton({
  label = "WhatsApp Us",
  serviceName,
  courseName,
  isMembership = false,
  fullWidth = false,
}: WhatsAppButtonProps) {
  const { isOpening, openGeneral, openForService, openForMembership, openForCourse } =
    useWhatsApp();

  const handlePress = () => {
    if (serviceName) return openForService(serviceName);
    if (courseName) return openForCourse(courseName);
    if (isMembership) return openForMembership();
    return openGeneral();
  };

  return (
    <CustomButton
      label={label}
      onPress={handlePress}
      variant="whatsapp"
      icon="logo-whatsapp"
      loading={isOpening}
      fullWidth={fullWidth}
    />
  );
}
