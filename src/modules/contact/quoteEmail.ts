import {extra,business} from "./fields";
export const quoteAddress = "49depannage@gmail.com";
const subject = encodeURIComponent("Demande de devis – Dépannage 49");

export function prepareQuoteEmail(data: FormData, serviceLabel?: string) {
  function field(name: string) {
    const value = data.get(name);
    return typeof value === "string" ? value.trim() : "";
  }

  const body = [
    "Bonjour,",
    "",
    "Je souhaite obtenir un devis.",
    `Service demandé — ${serviceLabel || field("Service concerné")}`,
    "",
    ...[...extra,...business].filter(field).map(key=>key+" — "+field(key)),
    field("Message"),
    "",
    `${field("Prénom")} ${field("Nom")}`,
    `Téléphone — ${field("Téléphone")}`,
    `E-mail — ${field("email")}`,
  ].join("\n").replace(/\r?\n/g, "\r\n");

  const url = `mailto:${quoteAddress}?subject=${subject}&body=${encodeURIComponent(body)}`;
  return { body, url };
}
