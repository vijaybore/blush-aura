import { Alert, Linking } from "react-native";
import { links } from "@/config/links";

/** Places a phone call to the business contact number. */
export async function callBusiness(): Promise<void> {
  const url = links.phoneCall();
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return;
    }
    Alert.alert("Calling Not Available", "This device can't place phone calls.");
  } catch (error) {
    Alert.alert("Something Went Wrong", "We couldn't start the call. Please try again.");
  }
}
