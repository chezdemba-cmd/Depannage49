import assert from "node:assert/strict";
import test from "node:test";
import { prepareQuoteEmail } from "./quoteEmail";

function quote(service: string, message: string) {
  const data = new FormData();
  data.set("Prénom", "Élodie");
  data.set("Nom", "D’Angers");
  data.set("Téléphone", "+33 0 00 00 00 00");
  data.set("email", "test+devis@example.com");
  data.set("Service concerné", service);
  data.set("Message", message);
  data.set("_next", "https://example.com/private");
  data.set("_subject", "Sujet ignoré");
  data.set("_honey", "champ invisible");
  return data;
}

test("les deux formulaires préparent le même devis avec le libellé visible", () => {
  const message = "Câble & prise ?\nÉtage #2 + éclairage";
  const page = prepareQuoteEmail(quote("electricite", message), "Électricité");
  const modal = prepareQuoteEmail(quote("Électricité", message));
  assert.deepEqual(page, modal);
  const draft = new URL(page.url);
  assert.equal(draft.protocol, "mailto:");
  assert.equal(draft.pathname, "49depannage@gmail.com");
  assert.equal(draft.searchParams.get("subject"), "Demande de devis – Dépannage 49");
  const body = draft.searchParams.get("body")!;
  assert.equal(body, page.body);
  for (const value of ["Élodie D’Angers", "Électricité", "+33 0 00 00 00 00", "test+devis@example.com", message.replace("\n", "\r\n")]) {
    assert.ok(body.includes(value));
  }
  assert.doesNotMatch(body, /private|invisible|ignoré/);
});

test("les données restent dans le corps du message, même pour une longue demande", () => {
  const message = "Début\r\n&bcc=autre@example.com&subject=X#test " + "é".repeat(2200) + " fin";
  const result = prepareQuoteEmail(quote("Autre", message));
  const draft = new URL(result.url);
  assert.deepEqual([...draft.searchParams.keys()], ["subject", "body"]);
  assert.equal(draft.hash, "");
  assert.ok(draft.searchParams.get("body")!.includes(message));
});
