import { Alert, Linking } from "react-native";
import { links } from "@/config/links";

/** Opens Google Maps directions to the branch address. */
export async function openDirections(): Promise<void> {
  const url = links.mapsDirections();
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return;
    }
    Alert.alert("Maps Not Available", "We couldn't open Google Maps on this device.");
  } catch (error) {
    Alert.alert("Something Went Wrong", "We couldn't open directions right now. Please try again.");
  }
}
