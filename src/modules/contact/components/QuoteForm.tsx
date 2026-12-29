"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { QuoteEmailButton } from "./QuoteEmailButton";
import {
  services,
  profiles,
  urgency,
  photoLimit,
  type QuoteSource,
  type QuoteResult,
} from "../fields";

async function submitOnline(
  data: FormData,
  source: QuoteSource,
  onSlow: () => void,
): Promise<QuoteResult> {
  const photo = data.get("photo");
  if (
    photo instanceof File &&
    photo.size &&
    (photo.size > photoLimit ||
      !["image/png", "image/jpeg"].includes(photo.type))
  )
    return "photo";
  data.set("source", source);
  const timer = setTimeout(onSlow, 10000);
  try {
    const r = await fetch("/api/devis", {
      method: "POST",
      body: data,
      headers: { "X-Quote": "1" },
      redirect: "error",
      signal: AbortSignal.timeout(185000),
    });
    const { result } = await r.json();
    if (r.ok && result === "accepted") return "accepted";
    if (["invalid", "photo", "busy"].includes(result)) return result;
    return "unconfirmed";
  } catch {
    return "unconfirmed";
  } finally {
    clearTimeout(timer);
  }
}
// Avant le chargement de React, un envoi natif ferait quitter la page au client.
const subscribe = () => () => {};
const inBrowser = () => true;
const onServer = () => false;

export function QuoteForm({
  source,
  professional = false,
}: {
  source: QuoteSource;
  professional?: boolean;
}) {
  const [pro, setPro] = useState(professional);
  const prefix = source === "devis" ? "modal-" : "";
  const [status, setStatus] = useState<
    "idle" | "sending" | "slow" | QuoteResult
  >("idle");
  const ready = useSyncExternalStore(subscribe, inBrowser, onServer);
  const pending = useRef(false);
  const [photoPending, setPhotoPending] = useState(false);
  const notice = useRef<HTMLParagraphElement>(null);
  const sending = status === "sending" || status === "slow";
  useEffect(() => {
    if (!sending && status !== "idle") notice.current?.focus();
  }, [status, sending]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || pending.current || status === "accepted") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const control of form.elements) {
      if ((control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement)
          && control.required && !control.value.trim()) {
        control.setCustomValidity("Renseignez ce champ avec du texte.");
        control.reportValidity();
        return;
      }
    }
    pending.current = true;
    setStatus("sending");
    try {
      const result = await submitOnline(data, source, () => setStatus("slow"));
      if (result === "accepted") {
        const photo = data.get("photo");
        setPhotoPending(photo instanceof File && photo.size > 0);
        form.reset();
        setPro(professional);
      }
      setStatus(result);
    } finally {
      pending.current = false;
    }
  }

  return (
    <form
      action="/api/devis"
      encType="multipart/form-data"
      method="POST"
      onSubmit={submit}
      onInput={(event) => {
        const input = event.target;
        if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)
          input.setCustomValidity("");
        if (!pending.current && status !== "idle") setStatus("idle");
      }}
      className="space-y-5"
    >
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        maxLength={180}
        autoComplete="off"
        hidden
      />

      <fieldset disabled={sending} className="min-w-0 space-y-5">
        <p className="text-sm text-slate-600">
          Tous les champs sont obligatoires sauf la photo. En urgence,{" "}
          <a className="underline" href="tel:+33759046370">
            appelez pour vérifier les disponibilités
          </a>
          .
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <label>
            Vous êtes
            <select
              className="block border rounded-md w-full p-2"
              name="Profil"
              disabled={!ready}
              value={profiles[Number(pro)]}
              onChange={(e) => setPro(e.target.value === "Professionnel")}
            >
              {profiles.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Urgence
            <select
              className="block border rounded-md w-full p-2"
              name="Urgence"
            >
              {urgency.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="md:col-span-2">
            Commune ou adresse d’intervention{pro ? " · zones souhaitées" : ""}
            <Input
              required
              maxLength={180}
              name="Commune ou adresse"
              placeholder="Angers, quartier ou communes"
            />
          </label>
          {pro && (
            <>
              <label className="md:col-span-2">
                Nom de l’entreprise ou de l’organisme
                <Input name="Entreprise" autoComplete="organization" required maxLength={180} />
              </label>
              <label>
                Nombre de logements ou sites
                <Input
                  type="number"
                  min={1}
                  max={999999}
                  required
                  name="Logements ou sites"
                />
              </label>
              <label>
                Fréquence souhaitée
                <Input
                  required
                  maxLength={180}
                  name="Fréquence"
                  placeholder="Mensuelle, à la demande…"
                />
              </label>
            </>
          )}
          <div className="space-y-2">
            <Label htmlFor={prefix + "firstname"}>Prénom</Label>
            <Input
              id={prefix + "firstname"}
              name="Prénom"
              maxLength={180}
              autoComplete="given-name"
              placeholder="Jean"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={prefix + "lastname"}>Nom</Label>
            <Input
              id={prefix + "lastname"}
              name="Nom"
              maxLength={180}
              autoComplete="family-name"
              placeholder="Dupont"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={prefix + "email"}>E-mail</Label>
            <Input
              id={prefix + "email"}
              name="email"
              type="email"
              pattern={"[^\\s@]+@[^\\s@]+\\.[^\\s@]+"}
              maxLength={180}
              autoComplete="email"
              placeholder="jean.dupont@email.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={prefix + "phone"}>Téléphone</Label>
            <Input
              id={prefix + "phone"}
              name="Téléphone"
              type="tel"
              pattern={"[+]?(?:[ .\\(\\)\\-]*[0-9]){8,15}[ .\\(\\)\\-]*"}
              title="8 à 15 chiffres, avec ou sans indicatif, espaces, points, tirets ou parenthèses"
              maxLength={180}
              autoComplete="tel"
              placeholder="07 59 04 63 70"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor={prefix + "service"}>Type de demande</Label>
          <select
            id={prefix + "service"}
            name="Service concerné"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Sélectionnez un domaine
            </option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor={prefix + "message"}>Votre message</Label>
          <Textarea
            id={prefix + "message"}
            name="Message"
            maxLength={3000}
            placeholder="Décrivez votre problème ou votre projet avec le plus de détails possible…"
            className={source === "devis" ? "min-h-[120px]" : "min-h-[150px]"}
            required
          />
        </div>
        <label className="block">
          Photo facultative · JPEG ou PNG, 3 Mo et 25 mégapixels maximum
          <input
            className="block w-full text-sm file:bg-slate-100 file:p-2 mt-2"
            type="file"
            accept="image/jpeg,image/png"
            name="photo"
          />
        </label>
        <p className="text-sm">
          Photo autorisée uniquement, sans visage ni document privé. FormSubmit
          peut transmettre le texte sans la photo. Si elle est indispensable,
          joignez-la vous-même par e-mail ou WhatsApp.
        </p>
      </fieldset>
      {status === "photo" && (
        <p role="alert" ref={notice} tabIndex={-1}>
          Retirez la photo ou choisissez un JPEG ou PNG lisible de 3 Mo et 25
          mégapixels maximum.
        </p>
      )}
      {status === "busy" && (
        <p role="alert" ref={notice} tabIndex={-1}>
          Trop de demandes. Patientez une minute ou utilisez le téléphone.
        </p>
      )}

      <Button
        type="submit"
        disabled={!ready || sending || status === "accepted"}
        className="h-12 w-full bg-primary text-lg text-white hover:bg-primary/90"
      >
        {sending
          ? "Envoi en cours…"
          : status === "accepted"
            ? "Envoi accepté"
            : status === "unconfirmed"
              ? "Réessayer l’envoi"
              : "Envoyer ma demande"}
      </Button>

      {status === "slow" && (
        <p
          role="status"
          className="rounded-lg bg-blue-50 p-3 text-sm text-blue-950"
        >
          La confirmation peut prendre jusqu’à 3 minutes. Gardez cette page
          ouverte sans renvoyer votre demande. En cas d’urgence, appelez le{" "}
          <a className="font-semibold underline" href="tel:+33759046370">
            07 59 04 63 70
          </a>
          .
        </p>
      )}

      {status === "accepted" && (
        <p
          ref={notice}
          tabIndex={-1}
          role="status"
          className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900"
        >
          Le service d’envoi a accepté votre demande. Sa réception reste à confirmer.
          {photoPending && (
            <strong className="block mt-2">
              Réception de la photo non confirmée. Envoyez uniquement la photo
              avec votre nom par WhatsApp ou{" "}
              <a className="underline" href="mailto:49depannage@gmail.com?subject=Photo%20de%20mon%20devis">
                joignez-la à un e-mail
              </a>. Inutile de renvoyer le devis.
            </strong>
          )}
        </p>
      )}
      {status === "invalid" && (
        <p role="alert" ref={notice} tabIndex={-1} className="text-sm text-red-800">
          Vérifiez les champs obligatoires, l’adresse e-mail et le téléphone (8
          à 15 chiffres).
        </p>
      )}
      {status === "unconfirmed" && (
        <p
          ref={notice}
          tabIndex={-1}
          role="alert"
          className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950"
        >
          Nous n’avons pas reçu de confirmation, mais votre demande a peut-être
          été transmise. Votre saisie est conservée. Pour éviter un doublon,
          appelez le{" "}
          <a className="font-semibold underline" href="tel:+33759046370">
            07 59 04 63 70
          </a>{" "}
          avant de la renvoyer.
        </p>
      )}
      {status !== "accepted" && <QuoteEmailButton disabled={!ready || sending} />}
      <a
        className="block underline text-center"
        href="https://wa.me/33759046370"
        target="_blank"
        rel="noopener noreferrer"
      >
        Ouvrir WhatsApp pour écrire un message
      </a>
    </form>
  );
}
