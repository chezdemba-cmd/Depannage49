import { quoteAddress } from "./quoteEmail";

export type QuoteSource = "contact" | "devis";
export type QuoteResult = "accepted" | "unconfirmed" | "invalid";

export const quoteEndpoint = "https://formsubmit.co/" + quoteAddress;
const api = "https://formsubmit.co/ajax/" + quoteAddress;
const fields = ["Prénom", "Nom", "email", "Téléphone", "Service concerné", "Message"];

export function quoteSubject(source: QuoteSource) {
  return `Nouvelle demande de ${source} - Site Web`;
}

// Un statut HTTP 200 peut aussi correspondre à un écran d’activation.
export async function sendQuote(
  data: FormData,
  source: QuoteSource,
  request = fetch,
  onSlow?: () => void,
): Promise<QuoteResult> {
  if (data.get("_honey")) return "invalid";
  const values: Record<string, string> = {};
  for (const field of fields) {
    const value = data.get(field);
    if (typeof value !== "string" || !value.trim()) return "invalid";
    values[field] = value.trim();
  }

  // FormSubmit peut livrer le devis plus de deux minutes après le clic.
  const controller = new AbortController();
  const slow = onSlow && setTimeout(onSlow, 10_000);
  const deadline = setTimeout(() => controller.abort(), 180_000);
  try {
    const response = await request(api, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      credentials: "omit",
      redirect: "error",
      signal: controller.signal,
      body: JSON.stringify({
        ...values,
        _subject: quoteSubject(source),
        _template: "table",
        _captcha: "true",
        _honey: "",
      }),
    });
    if (!response.ok) return "unconfirmed";
    const result = await response.json();
    if (result?.success !== true && result?.success !== "true") return "unconfirmed";
    if (/activat|confirm your|captcha|spam|failed|error/i.test(String(result.message ?? ""))) {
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
