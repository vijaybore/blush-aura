/**
 * Maps service layer.
 *
 * Re-exports the local directions utility today. Kept as a separate module
 * so a future integration (e.g. an in-app map / booking-aware routing API)
 * can replace the implementation without changing call sites.
 */
export { openDirections } from "@/utils/maps";
