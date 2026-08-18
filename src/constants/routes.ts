/**
 * Centralized route paths used with expo-router's Link/router.push.
 * Keeps navigation string literals out of components.
 */
export const routes = {
  home: "/",
  services: "/services",
  membership: "/membership",
  contact: "/contact",
  academy: "/academy",
  serviceDetail: (id: string) => `/services/${id}` as const,
} as const;
