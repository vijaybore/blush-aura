import { appConfig } from "@/config/appConfig";

/**
 * Centralized external link builders.
 * Every WhatsApp / call / maps URL in the app is generated from here.
 */
export const links = {
  whatsapp: (message: string) =>
    `https://wa.me/${appConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`,

  phoneCall: () => `tel:${appConfig.contact.phoneNumberIntl}`,

  mapsDirections: () =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      appConfig.branch.fullAddress
    )}`,
} as const;
