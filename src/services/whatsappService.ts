/**
 * WhatsApp service layer.
 *
 * Today this simply re-exports the local Linking-based utility. It exists as
 * its own module so that a future backend (e.g. a booking API that sends
 * WhatsApp templates server-side) can be swapped in here without touching
 * any screen or component call sites.
 */
export {
  openWhatsApp,
  openServiceWhatsApp,
  openMembershipWhatsApp,
  openCourseWhatsApp,
} from "@/utils/whatsapp";
