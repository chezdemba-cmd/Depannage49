export const services = [
  "Plomberie",
  "Électricité",
  "Montage et fixations",
  "Réparation de mobilier",
  "Maintenance locative",
  "Chauffage / Climatisation",
  "Serrurerie",
  "Vitrerie",
  "Autre",
];
export const profiles = ["Particulier", "Professionnel"];
export const urgency = ["À planifier", "Urgent", "Date à convenir"];
export const extra = ["Profil", "Commune ou adresse", "Urgence"];
export const business = ["Entreprise", "Logements ou sites", "Fréquence"];
export const photoLimit = 3_000_000;
export type QuoteSource = "contact" | "devis";
export type QuoteResult =
  "accepted" | "unconfirmed" | "invalid" | "photo" | "busy";
