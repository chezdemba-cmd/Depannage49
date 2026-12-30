import { quoteAddress } from "./quoteEmail";

import type { QuoteSource, QuoteResult } from "./fields";
import { validateQuote } from "./validation";

const api = "https://formsubmit.co/ajax/" + quoteAddress;

export function quoteSubject(source: QuoteSource) {
  return `Nouvelle demande de ${source} - Site Web`;
}

export function preparePayload(
  data: FormData,
  source: QuoteSource,
  formUrl?: string,
): Record<string, string> | "invalid" {
  if (data.get("_honey")) return "invalid";
  const { values, errors } = validateQuote(data);
  if (Object.keys(errors).length) return "invalid";

  return {
    ...values,
    ...(formUrl ? { _url: formUrl } : {}),
    _subject: quoteSubject(source),
    _template: "table",
    _captcha: "true",
    _honey: "",
  };
}

// Le canal AJAX n'est utilisé que pour les demandes sans fichier.
export async function sendQuote(
  data: FormData,
  source: QuoteSource,
  request = fetch,
  onSlow?: () => void,
  formUrl?: string,
): Promise<QuoteResult> {
  const payload = preparePayload(data, source, formUrl);
  if (payload === "invalid") return "invalid";
  const photo = data.get("photo");
  if (photo instanceof File && (photo.size || photo.name)) return "photo";
  // FormSubmit peut livrer le devis plus de deux minutes après le clic.
  const controller = new AbortController();
  const slow = onSlow && setTimeout(onSlow, 10_000);
  const deadline = setTimeout(() => controller.abort(), 180_000);
  try {
    const response = await request(api, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      credentials: "omit",
      redirect: "error",
      signal: controller.signal,
      body: JSON.stringify(payload),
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
