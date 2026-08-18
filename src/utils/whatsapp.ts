import { Alert, Linking } from "react-native";
import { links } from "@/config/links";
import { appConfig } from "@/config/appConfig";

/**
 * Opens WhatsApp with the given pre-filled message.
 * Falls back to an alert with a call option if WhatsApp is unavailable.
 */
async function openWhatsAppWithMessage(message: string): Promise<void> {
  const url = links.whatsapp(message);
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return;
    }
    handleUnavailable();
  } catch (error) {
    handleUnavailable();
  }
}

function handleUnavailable(): void {
  Alert.alert(
    "WhatsApp Not Available",
    `It looks like WhatsApp isn't installed on this device. You can reach us directly at ${appConfig.contact.phoneNumberFormatted}.`,
    [
      { text: "Call Instead", onPress: () => Linking.openURL(`tel:${appConfig.contact.phoneNumberIntl}`) },
      { text: "OK", style: "cancel" },
    ]
  );
}

/** Open WhatsApp with the general enquiry message. */
export const openWhatsApp = (): Promise<void> =>
  openWhatsAppWithMessage(appConfig.messages.general);

/** Open WhatsApp with a service-specific enquiry message. */
export const openServiceWhatsApp = (serviceName: string): Promise<void> =>
  openWhatsAppWithMessage(appConfig.messages.service(serviceName));

/** Open WhatsApp with a membership enquiry message. */
export const openMembershipWhatsApp = (): Promise<void> =>
  openWhatsAppWithMessage(appConfig.messages.membership);

/** Open WhatsApp with a course-specific enquiry message. */
export const openCourseWhatsApp = (courseName: string): Promise<void> =>
  openWhatsAppWithMessage(appConfig.messages.course(courseName));
