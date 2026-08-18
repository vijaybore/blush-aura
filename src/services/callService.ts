/**
 * Call service layer.
 *
 * Re-exports the local dialer utility today. Kept separate so a future
 * click-to-call / CRM-integrated calling backend can be dropped in later
 * without changing call sites.
 */
export { callBusiness } from "@/utils/phone";
