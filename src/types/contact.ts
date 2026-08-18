export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactAction {
  id: string;
  label: string;
  icon: string;
  type: "whatsapp" | "call" | "directions";
}
