import { useCallback, useState } from "react";
import { openDirections } from "@/services/mapsService";

/** Hook exposing the directions action with a lightweight busy state. */
export function useMaps() {
  const [isOpening, setIsOpening] = useState(false);

  const getDirections = useCallback(async () => {
    setIsOpening(true);
    try {
      await openDirections();
    } finally {
      setIsOpening(false);
    }
  }, []);

  return { isOpening, getDirections };
}
