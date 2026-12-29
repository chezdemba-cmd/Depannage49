import assert from "node:assert/strict";
import test from "node:test";
import { sendQuote } from "./sendQuote";

function fixture() {
  const values = new FormData();
  for (const [k, v] of Object.entries({
    Profil:"Particulier", "Commune ou adresse":"Angers", Urgence:"À planifier", Prénom: "Éva", Nom: "Test", email: "test@example.com", Téléphone: "0000000000",
    "Service concerné": "Électricité", Message: "  Ampoule & prise\nCôté jardin  ",
    _cc: "autre@example.com", _subject: "ignoré", _captcha: "false",
  })) values.set(k, v);
  return values;
}

for (const source of ["devis", "contact"] as const) {
  test(`envoi ${source} avec destinataire fixe et champs limités`, async () => {
    let calls = 0;
    const result = await sendQuote(fixture(), source, async (url, opts) => {
      calls++;
      assert.equal(url, "https://formsubmit.co/ajax/49depannage@gmail.com");
      assert.equal(opts?.method, "POST");
      const data = JSON.parse(String(opts?.body));
      assert.equal(data._captcha, "true");
      assert.equal(data._cc, undefined);
      assert.equal(data._subject, `Nouvelle demande de ${source} - Site Web`);
      assert.equal(data.Message, "Ampoule & prise\nCôté jardin");
      assert.equal(data["Service concerné"], "Électricité");
      return Response.json({ success: source === "devis" ? true : "true", message: "Thanks for your submission!" });
    });
    assert.equal(result, "accepted");
    assert.equal(calls, 1);
  });
}

test("un fichier ne part jamais par le canal AJAX", async () => {
  const values = fixture();
  values.set("photo", new Blob(["jpeg"]), "photo.jpg");
  let calls = 0;
  const result = await sendQuote(values, "devis", async () => {
    calls++;
    return Response.json({ success: true });
  });
  assert.equal(result, "photo");
  assert.equal(calls, 0);
});

test("les erreurs ne produisent ni confirmation, ni deuxième envoi, ni perte des champs", async () => {
  for (const response of [
    () => new Response("Server Error", { status: 500 }),
    () => new Response("<html>challenge</html>"),
    () => Response.json({ success: "false" }),
    () => Response.json({ success: true, message: "Please activate your form" }),
    () => Response.json({ success: false }),
    () => Response.json({}),
    () => { throw new Error("timeout"); },
  ]) {
    const data = fixture();
    const snapshot = [...data.entries()];
    let calls = 0;
    const result = await sendQuote(data, "contact", async () => { calls++; return response(); });
    assert.equal(result, "unconfirmed");
    assert.equal(calls, 1);
    assert.deepEqual([...data.entries()], snapshot);
  }
});

test("bloque les champs vides et le piège à robots avant toute requête", async () => {
  for (const [name, value] of [["_honey", "robot"], ["Nom", " "], ["Message", ""]]) {
    const data = fixture();
    data.set(name, value);
    let calls = 0;
    assert.equal(await sendQuote(data, "devis", async () => { calls++; return Response.json({}); }), "invalid");
    assert.equal(calls, 0);
  }
});

test("une réponse lente reste valable sans nouvel envoi", async (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  let calls = 0;
  let notices = 0;
  const result = sendQuote(fixture(), "devis", async (_, options) => {
    calls++;
    return new Promise<Response>((resolve, reject) => {
      options?.signal?.addEventListener("abort", () => reject(new Error("timeout")));
      setTimeout(() => resolve(Response.json({ success: "true" })), 150_000);
    });
  }, () => notices++);
  context.mock.timers.tick(9_999);
  assert.equal(notices, 0);
  context.mock.timers.tick(1);
  assert.equal(notices, 1);
  context.mock.timers.tick(140_000);
  assert.equal(await result, "accepted");
  assert.equal(notices, 1);
  assert.equal(calls, 1);
});

test("après trois minutes sans réponse, garde les données et ne relance pas", async (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  const data = fixture();
  const snapshot = [...data.entries()];
  let calls = 0;
  const result = sendQuote(data, "contact", async (_, options) => {
    calls++;
    return new Promise<Response>((_, reject) => {
      options?.signal?.addEventListener("abort", () => reject(new Error("timeout")));
    });
  });
  context.mock.timers.tick(180_000);
  assert.equal(await result, "unconfirmed");
  assert.deepEqual([...data.entries()], snapshot);
  assert.equal(calls, 1);
});

test("une confirmation rapide annule le rappel d’attente", async (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  let notices = 0;
  const result = await sendQuote(fixture(), "contact", async () =>
    Response.json({ success: true }), () => notices++);
  context.mock.timers.tick(180_000);
  assert.equal(result, "accepted");
  assert.equal(notices, 0);
});
