import { useCallback, useState } from "react";
import { callBusiness } from "@/services/callService";

/** Hook exposing the call action with a lightweight busy state. */
export function useCall() {
  const [isCalling, setIsCalling] = useState(false);

  const call = useCallback(async () => {
    setIsCalling(true);
    try {
      await callBusiness();
    } finally {
      setIsCalling(false);
    }
  }, []);

  return { isCalling, call };
}
