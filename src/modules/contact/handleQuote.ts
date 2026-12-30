import sharp from "sharp";
import { siteOrigin } from "@/lib/site";
import { preparePayload, sendQuote } from "./sendQuote";
import { photoLimit, type QuoteResult } from "./fields";
import { validateQuote } from "./validation";

const limit = photoLimit + 64_000;
const recent: number[] = [];
function reply(result: QuoteResult, status = 400) {
  return Response.json(
    { result },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function handleQuote(req: Request, deliver = fetch) {
  const type = req.headers.get("content-type") || "";
  if (
    !type.startsWith("multipart/form-data;") ||
    req.headers.get("x-quote") !== "1" ||
    !req.body
  )
    return reply("invalid");
  if (Number(req.headers.get("content-length")) > limit)
    return reply("photo", 413);
  // Ne jamais réutiliser les paramètres privés de la page ou une URL fournie par le formulaire.
  const origin = req.headers.get("origin") || new URL(req.url).origin;
  const allowed = origin === siteOrigin || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  if (!allowed) return reply("invalid");
  const now = Date.now();
  while (recent.length && recent[0] < now - 60000) recent.shift();
  if (recent.length >= 30) return reply("busy", 429);
  recent.push(now);
  let data: FormData;
  try {
    const reader = req.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) {
        await reader.cancel();
        return reply("photo", 413);
      }
      chunks.push(value);
    }
    data = await new Response(Buffer.concat(chunks), {
      headers: { "Content-Type": type },
    }).formData();
  } catch {
    return reply("invalid");
  }
  const source = data.get("source");
  if ((source !== "contact" && source !== "devis") || data.get("_honey"))
    return reply("invalid");
  const { errors } = validateQuote(data);
  if (Object.keys(errors).length)
    return Response.json({ result: "invalid", errors }, {
      status: 400, headers: { "Cache-Control": "no-store" },
    });
  const files = [...data.values()].filter(
    (v): v is File => typeof v !== "string",
  );
  if (files.length > 1 || (files[0] && files[0] !== data.get("photo")))
    return reply("photo");
  const file = files[0];
  if (file && (file.size || file.name)) {
    const payload = preparePayload(data, source, origin + "/");
    if (payload === "invalid") return reply("invalid");
    if (
      !file.size ||
      file.size > photoLimit ||
      !["image/jpeg", "image/png"].includes(file.type)
    )
      return reply("photo");
    try {
      const img = sharp(Buffer.from(await file.arrayBuffer()), {
        limitInputPixels: 25_000_000,
        failOn: "warning",
      });
      const meta = await img.metadata();
      if (file.type !== "image/" + meta.format || (meta.pages ?? 1) > 1)
        return reply("photo");
      const clean = await img
        .rotate()
        .resize({
          width: 1600,
          height: 1600,
          fit: "inside",
          withoutEnlargement: true,
        })
        .jpeg({ quality: 82 })
        .toBuffer();
      // Préparation seulement. Le navigateur doit soumettre le formulaire natif
      // et permettre au visiteur de terminer la vérification chez FormSubmit.
      const prepared = new FormData();
      for (const [name, value] of Object.entries(payload)) prepared.set(name, value);
      prepared.set("_next", origin + "/contact/retour");
      prepared.set("attachment", new Blob([new Uint8Array(clean)], { type: "image/jpeg" }), "intervention.jpg");
      return new Response(prepared, {
        headers: { "Cache-Control": "no-store", "X-Quote": "prepared" },
      });
    } catch {
      return reply("photo");
    }
  }
  const result = await sendQuote(data, source, deliver, undefined, origin + "/");
  return reply(
    result,
    result === "accepted" ? 200 : result === "invalid" ? 400 : 502,
  );
}
