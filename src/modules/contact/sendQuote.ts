import { quoteAddress } from "./quoteEmail";

import {
  services,
  profiles,
  urgency,
  extra,
  business,
  type QuoteSource,
  type QuoteResult,
} from "./fields";
const api = "https://formsubmit.co/ajax/" + quoteAddress;
const fields = [
  "Prénom",
  "Nom",
  "email",
  "Téléphone",
  "Service concerné",
  "Message",
];

export function quoteSubject(source: QuoteSource) {
  return `Nouvelle demande de ${source} - Site Web`;
}

// Un statut HTTP 200 peut aussi correspondre à un écran d’activation.
export async function sendQuote(
  data: FormData,
  source: QuoteSource,
  request = fetch,
  onSlow?: () => void,
  attachment?: Blob,
  formUrl?: string,
): Promise<QuoteResult> {
  if (data.get("_honey")) return "invalid";
  const values: Record<string, string> = {};
  for (const field of [
    ...fields,
    ...extra,
    ...(data.get("Profil") === "Professionnel" ? business : []),
  ]) {
    const value = data.get(field);
    if (
      typeof value !== "string" ||
      !value.trim() ||
      value.length > (field === "Message" ? 3000 : 180)
    )
      return "invalid";
    values[field] = value.trim();
  }

  if (
    !profiles.includes(values.Profil) ||
    !services.includes(values["Service concerné"]) ||
    !urgency.includes(values.Urgence) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
    !/^\+?\d{8,15}$/.test(values.Téléphone.replace(/[ .()-]/g, "")) ||
    (values.Profil === "Professionnel" &&
      !/^[1-9]\d{0,5}$/.test(values["Logements ou sites"]))
  )
    return "invalid";

  // FormSubmit peut livrer le devis plus de deux minutes après le clic.
  const controller = new AbortController();
  const slow = onSlow && setTimeout(onSlow, 10_000);
  const deadline = setTimeout(() => controller.abort(), 180_000);
  try {
    const payload = {
      ...values,
      ...(formUrl ? { _url: formUrl } : {}),
      _subject: quoteSubject(source),
      _template: "table",
      _captcha: "true",
      _honey: "",
    };
    const multipart = new FormData();
    if (attachment) {
      for (const [k, v] of Object.entries(payload)) multipart.set(k, v);
      multipart.set("attachment", attachment, "intervention.jpg");
    }
    const response = await request(api, {
      method: "POST",
      headers: {
        Accept: "application/json",
        ...(!attachment ? { "Content-Type": "application/json" } : {}),
      },
      credentials: "omit",
      redirect: "error",
      signal: controller.signal,
      body: attachment ? multipart : JSON.stringify(payload),
    });
    if (!response.ok) return "unconfirmed";
    const result = await response.json();
    if (result?.success !== true && result?.success !== "true")
      return "unconfirmed";
    if (
      /activat|confirm your|captcha|spam|failed|error/i.test(
        String(result.message ?? ""),
      )
    ) {
      return "unconfirmed";
    }
    return "accepted";
  } catch {
    // Ne jamais relancer automatiquement une demande dont l’issue est inconnue.
    return "unconfirmed";
  } finally {
    clearTimeout(slow);
    clearTimeout(deadline);
  }
}
