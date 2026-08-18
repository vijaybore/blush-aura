import { useCallback, useState } from "react";
import {
  openWhatsApp,
  openServiceWhatsApp,
  openMembershipWhatsApp,
  openCourseWhatsApp,
} from "@/services/whatsappService";

/**
 * Hook exposing WhatsApp enquiry actions with a lightweight busy state,
 * useful for disabling a button while the link resolves.
 */
export function useWhatsApp() {
  const [isOpening, setIsOpening] = useState(false);

  const withBusyState = useCallback(async (action: () => Promise<void>) => {
    setIsOpening(true);
    try {
      await action();
    } finally {
      setIsOpening(false);
    }
  }, []);

  return {
    isOpening,
    openGeneral: () => withBusyState(openWhatsApp),
    openForService: (serviceName: string) =>
      withBusyState(() => openServiceWhatsApp(serviceName)),
    openForMembership: () => withBusyState(openMembershipWhatsApp),
    openForCourse: (courseName: string) =>
      withBusyState(() => openCourseWhatsApp(courseName)),
  };
}
