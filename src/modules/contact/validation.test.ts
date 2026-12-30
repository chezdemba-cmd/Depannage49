import test from "node:test";
import assert from "node:assert/strict";
import { validateQuote } from "./validation";
import { handleQuote } from "./handleQuote";

test("champs conditionnels, téléphone copié et choix ambigus", () => {
  const data = new FormData();
  data.set("Profil", "Particulier");
  data.set("Téléphone", "+33 6 00 00 00 00");
  data.set("Entreprise", "Ne pas envoyer");
  data.set("Commune ou adresse", "  ");
  const { values, errors } = validateQuote(data);
  assert.equal(errors.Téléphone, undefined);
  assert.ok(errors["Commune ou adresse"]);
  assert.equal(values.Entreprise, undefined);
  data.set("Profil", "Professionnel");
  data.set("Entreprise", "");
  data.append("Téléphone", "12345678");
  assert.ok(validateQuote(data).errors.Entreprise);
  assert.ok(validateQuote(data).errors.Téléphone);
});

test("l’API indique les champs à corriger sans renvoyer les données saisies", async () => {
  const data = new FormData();
  data.set("source", "devis");
  data.set("Profil", "Professionnel");
  data.set("email", "adresse-fictive-invalide");
  let calls = 0;
  const r = await handleQuote(new Request("http://localhost/api/devis", {
    method: "POST", headers: { "X-Quote": "1" }, body: data,
  }), async () => { calls++; return Response.json({ success: true }); });
  const result = await r.json();
  assert.equal(calls, 0);
  assert.equal(r.status, 400);
  assert.equal(r.headers.get("cache-control"), "no-store");
  assert.equal(result.result, "invalid");
  assert.ok(result.errors.email && result.errors.Entreprise && result.errors.Message);
  assert.ok(!JSON.stringify(result).includes("adresse-fictive-invalide"));
});
