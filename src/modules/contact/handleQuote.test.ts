import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { handleQuote } from "./handleQuote";
import { prepareQuoteEmail } from "./quoteEmail";

function form() {
  const data = new FormData();
  for (const [k, v] of Object.entries({
    source: "contact",
    Prénom: "Test",
    Nom: "Exemple",
    email: "test@example.com",
    Téléphone: "0000000000",
    Profil: "Professionnel",
    Entreprise: "Société fictive",
    "Logements ou sites": "8",
    Fréquence: "Mensuelle",
    "Commune ou adresse": "Angers",
    Urgence: "À planifier",
    "Service concerné": "Maintenance locative",
    Message: "Meubles",
    _cc: "unwanted@example.com",
  }))
    data.set(k, v);
  return data;
}
function request(body: FormData) {
  return new Request("http://localhost/api/devis", {
    method: "POST",
    headers: { "X-Quote": "1" },
    body,
  });
}
test("photo réencodée pour le navigateur, sans appel AJAX ni destinataire injecté", async () => {
  const data = form();
  const png = await sharp({
    create: { width: 10, height: 20, channels: 3, background: "red" },
  })
    .png()
    .withMetadata()
    .toBuffer();
  data.set(
    "photo",
    new Blob([new Uint8Array(png)], { type: "image/png" }),
    "privé.png",
  );
  const draft = prepareQuoteEmail(data).body;
  assert.match(draft, /Mensuelle/);
  assert.match(draft, /Entreprise — Société fictive/);
  assert.match(draft, /Logements ou sites — 8/);
  data.set("_next", "https://example.invalid/");
  data.set("_captcha", "false");
  let calls = 0;
  const res = await handleQuote(request(data), async () => {
    calls++;
    return Response.json({ success: true });
  });
  assert.equal(res.status, 200);
  assert.equal(calls, 0);
  assert.equal(res.headers.get("x-quote"), "prepared");
  assert.equal(res.headers.get("cache-control"), "no-store");
  const received = await res.formData();
  assert.equal(received.get("_next"), "http://localhost/contact/retour");
  assert.equal(received.get("_captcha"), "true");
  assert.equal(received?.get("_cc"), null);
  assert.equal(received?.get("_url"), "http://localhost/");
  assert.equal(received?.get("Fréquence"), "Mensuelle");
  assert.equal(received?.get("Entreprise"), "Société fictive");
  const photo = received?.get("attachment");
  assert.ok(photo instanceof File);
  assert.equal(photo.name, "intervention.jpg");
  const meta = await sharp(Buffer.from(await photo.arrayBuffer())).metadata();
  assert.equal(meta.format, "jpeg");
  assert.equal(meta.exif, undefined);
});
test("champs pro, contact, piège et fichiers invalides bloqués avant envoi", async () => {
  let calls = 0;
  for (const [k, v] of Object.entries({
    "Logements ou sites": "0",
    Entreprise: "  ",
    Fréquence: " ",
    "Commune ou adresse": "",
    Téléphone: "abc",
    email: "xxx",
    _honey: "robot",
    photo: new Blob(["pas une image"], { type: "image/jpeg" }),
    taille: new Blob([new Uint8Array(3000001)], { type: "image/png" }),
  })) {
    const data = form();
    data.set(k === "taille" ? "photo" : k, v);
    const res = await handleQuote(request(data), async () => {
      calls++;
      return Response.json({ success: true });
    });
    assert.equal(res.status, 400, k);
  }
  assert.equal(calls, 0);
});
test("particulier sans photo, activation et acceptation distinctes", async () => {
  const data = form();
  data.set("Profil", "Particulier");
  for (const [message, status] of [
    ["Please activate", 502],
    ["Thanks", 200],
  ] as const) {
    const response = await handleQuote(request(data), async (_, init) => {
      assert.equal(JSON.parse(String(init?.body)).Fréquence, undefined);
      assert.equal(JSON.parse(String(init?.body)).Entreprise, undefined);
      return Response.json({ success: true, message });
    });
    assert.equal(response.status, status);
  }
});

test("origine externe rejetée et URL de page sans paramètres privés", async () => {
  const data = form();
  data.set("_url", "https://example.invalid/");
  let calls = 0;
  for (const [origin, expected] of [["https://example.invalid", 400], ["https://www.depannage49.com", 200]] as const) {
    const req = request(data);
    req.headers.set("origin", origin);
    const res = await handleQuote(req, async (_, init) => {
      calls++;
      assert.equal(JSON.parse(String(init?.body))._url, "https://www.depannage49.com/");
      return Response.json({ success: true });
    });
    assert.equal(res.status, expected);
  }
  assert.equal(calls, 1);
});
