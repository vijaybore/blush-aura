/**
 * Central business configuration.
 * All brand copy, contact details, and business info live here —
 * never hardcode these strings inside screens/components.
 */
export const appConfig = {
  brand: {
    name: "Blush Aura",
    subtitle: "BEAUTY & WELLNESS HUB",
    tagline: "Enhance Your Beauty. Empower Your Confidence.",
    statement: "Your One-Stop Destination for Beauty, Wellness & Transformation",
    supportingText: "One Destination – Endless Possibilities. Confidence, Care & Change!",
  },

  contact: {
    contactPersonName: "Ms. Priyanka",
    contactPersonLabel: "Contact for an Appointment",
    phoneNumber: "9579028317",
    phoneNumberFormatted: "+91 95790 28317",
    phoneNumberIntl: "+919579028317",
    whatsappNumber: "919579028317",
  },

  branch: {
    name: "Rajgurunagar Branch",
    addressLines: [
      "Atharv Complex,",
      "Near Mahatma Gandhi Highschool,",
      "Wada Road, Rajgurunagar, Pune",
    ],
    fullAddress:
      "Atharv Complex, Near Mahatma Gandhi Highschool, Wada Road, Rajgurunagar, Pune",
  },

  membership: {
    title: "Blush Aura Annual Membership",
    promoTitle: "ANNUAL MEMBERSHIP OPEN",
    highlight: "SAVE UPTO ₹10,000 P.A.",
  },

  messages: {
    general:
      "Hello Blush Aura Beauty & Wellness Hub, I would like to know more about your beauty and wellness services.",
    service: (serviceName: string) =>
      `Hello Blush Aura Beauty & Wellness Hub, I am interested in ${serviceName}. Please share the details, pricing and available appointment slots.`,
    membership:
      "Hello Blush Aura Beauty & Wellness Hub, I am interested in the Annual Membership. Please share the details and benefits.",
    course: (courseName: string) =>
      `Hello Blush Aura Beauty & Wellness Hub, I am interested in the ${courseName} course. Please share the details, duration and fees.`,
  },
} as const;
