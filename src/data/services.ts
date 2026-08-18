import { ServiceCategory } from "@/types/service";

export const services: ServiceCategory[] = [
  {
    id: "beauty-treatments",
    title: "Beauty Treatments",
    shortDescription: "Professional beauty and skincare treatments.",
    description:
      "Rejuvenate your skin with our range of professional beauty treatments, performed by trained experts using premium, hygienic products for visible, lasting results.",
    icon: "sparkles",
    imageKey: "beautyTreatments",
    benefits: [
      "Certified skincare specialists",
      "Premium, hygienic products",
      "Treatments for every skin type",
      "Relaxing, private treatment rooms",
    ],
    services: [
      "HydraFacial",
      "Skin Brightening Treatments",
      "Anti-Aging Treatments",
      "Acne & Pigmentation Treatments",
      "Clean-Up & Detox",
      "Gold & Luxury Facials",
      "Body Polishing",
      "Waxing – All Types",
      "Manicure & Pedicure",
      "Threading & Bleach",
    ],
  },
  {
    id: "makeup-studio",
    title: "Makeup Studio",
    shortDescription: "Bridal, party & professional makeup artistry.",
    description:
      "From bridal elegance to editorial glam, our makeup studio brings out your most confident look for every occasion, using premium HD and airbrush techniques.",
    icon: "brush",
    imageKey: "makeupStudio",
    benefits: [
      "Bridal & occasion specialists",
      "HD & airbrush makeup techniques",
      "Long-lasting, camera-ready finish",
      "Complete draping & styling support",
    ],
    services: [
      "Bridal Makeup",
      "Engagement Makeup",
      "Party & Evening Makeup",
      "HD / Airbrush Makeup",
      "Editorial & Photoshoot Makeup",
      "Draping & Styling",
      "Makeup for All Occasions",
    ],
  },
  {
    id: "hair-dresser",
    title: "Hair Dresser",
    shortDescription: "Cuts, coloring, styling & scalp treatments.",
    description:
      "Transform your hair with expert cuts, coloring, and treatments tailored to your texture and lifestyle, using quality products that keep your hair healthy.",
    icon: "cut",
    imageKey: "hairDresser",
    benefits: [
      "Experienced senior stylists",
      "Global coloring & balayage expertise",
      "Deep-conditioning spa treatments",
      "Occasion-ready styling",
    ],
    services: [
      "Haircuts",
      "Hair Styling & Blow Dry",
      "Hair Coloring",
      "Global Hair Color",
      "Highlights",
      "Balayage",
      "Smoothening",
      "Keratin Treatments",
      "Hair Spa & Scalp Treatments",
      "Rebonding",
      "Updos & Hairstyling for Occasions",
    ],
  },
  {
    id: "training-academy",
    title: "Certifications / Training Academy",
    shortDescription: "Professional beauty courses & certifications.",
    description:
      "Build a career in beauty and wellness with our government-recognized certification programs, taught by industry professionals with hands-on training.",
    icon: "school",
    imageKey: "trainingAcademy",
    benefits: [
      "Government recognized certification",
      "Hands-on, practical training",
      "Industry-experienced faculty",
      "Career & placement guidance",
    ],
    services: [
      "Professional Beauty Courses",
      "Makeup Artist Certification",
      "Hair Styling Courses",
      "Skin & Hair Care Courses",
      "Nail Art Certification",
      "Advanced Aesthetics Training",
      "Personal Grooming & Personality Development",
      "Government Recognized Certification Programs",
    ],
  },
];

export const getServiceById = (id: string): ServiceCategory | undefined =>
  services.find((category) => category.id === id);
