import { services, profiles, urgency, extra, business } from "./fields";

const common = ["Prénom", "Nom", "email", "Téléphone", "Service concerné", "Message", ...extra];
const choices: Record<string, string[]> = { Profil: profiles, Urgence: urgency, "Service concerné": services };
const hints: Record<string, string> = {
  "Service concerné": "Choisissez un service, ou « Autre » en cas de doute.",
  "Commune ou adresse": "Indiquez au moins la commune.",
  Message: "Décrivez en quelques mots ce qu’il faut faire.",
  Entreprise: "Indiquez le nom de votre entreprise ou organisme.",
  "Logements ou sites": "Indiquez le nombre de logements ou de sites.",
  Fréquence: "Indiquez la fréquence souhaitée, même pour une seule fois.",
  "Téléphone": "Indiquez un numéro pour vous rappeler.",
  email: "Indiquez l’adresse à laquelle envoyer le devis.",
  "Prénom": "Indiquez votre prénom.",
  Nom: "Indiquez votre nom.",
};

export function validateQuote(data: FormData) {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};
  const pro = data.get("Profil") === "Professionnel";
  for (const field of pro ? [...common, ...business] : common) {
    const raw = data.get(field);
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value || typeof raw !== "string" || data.getAll(field).length !== 1)
      errors[field] = hints[field] || "Sélectionnez une option.";
    else if (raw.length > (field === "Message" ? 3000 : 180))
      errors[field] = "Ce champ est trop long.";
    else if (choices[field] && !choices[field].includes(value))
      errors[field] = "Sélectionnez une option proposée.";
    else if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      errors[field] = "Vérifiez votre e-mail, par exemple nom@exemple.fr.";
    else if (field === "Téléphone" && !/^\+?\d{8,15}$/.test(value.replace(/[ .()\u00a0\u202f-]/g, "")))
      errors[field] = "Saisissez un numéro de 8 à 15 chiffres.";
    else if (field === "Logements ou sites" && !/^[1-9]\d{0,5}$/.test(value))
      errors[field] = "Indiquez un nombre entier entre 1 et 999 999.";
    else values[field] = value;
  }
  return { values, errors };
}
