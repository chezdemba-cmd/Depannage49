"use client";

import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { QuoteEmailButton } from "./QuoteEmailButton";
import { quoteEndpoint, quoteSubject, sendQuote, type QuoteResult, type QuoteSource } from "../sendQuote";

const services = ["Plomberie", "Électricité", "Chauffage / Climatisation", "Serrurerie", "Vitrerie", "Autre"];

// Avant le chargement de React, un envoi natif ferait quitter la page au client.
const subscribe = () => () => {};
const inBrowser = () => true;
const onServer = () => false;

export function QuoteForm({ source }: { source: QuoteSource }) {
  const prefix = source === "devis" ? "modal-" : "";
  const [status, setStatus] = useState<"idle" | "sending" | "slow" | QuoteResult>("idle");
  const ready = useSyncExternalStore(subscribe, inBrowser, onServer);
  const pending = useRef(false);
  const sending = status === "sending" || status === "slow";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || pending.current || status === "accepted") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    pending.current = true;
    setStatus("sending");
    try {
      const result = await sendQuote(data, source, fetch, () => setStatus("slow"));
      if (result === "accepted") form.reset();
      setStatus(result);
    } finally {
      pending.current = false;
    }
  }

  return (
    <form
      action={quoteEndpoint}
      method="POST"
      onSubmit={submit}
      onInput={() => { if (!pending.current && status !== "idle") setStatus("idle"); }}
      className="space-y-5"
    >
      <input type="hidden" name="_subject" value={quoteSubject(source)} />
      <input type="hidden" name="_captcha" value="true" />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />

      <fieldset disabled={sending} className="min-w-0 space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={prefix + "firstname"}>Prénom</Label>
            <Input id={prefix + "firstname"} name="Prénom" autoComplete="given-name" placeholder="Jean" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor={prefix + "lastname"}>Nom</Label>
            <Input id={prefix + "lastname"} name="Nom" autoComplete="family-name" placeholder="Dupont" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor={prefix + "email"}>E-mail</Label>
            <Input id={prefix + "email"} name="email" type="email" autoComplete="email" placeholder="jean.dupont@email.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor={prefix + "phone"}>Téléphone</Label>
            <Input id={prefix + "phone"} name="Téléphone" type="tel" autoComplete="tel" placeholder="07 59 04 63 70" required />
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
            <option value="" disabled>Sélectionnez un domaine</option>
            {services.map(service => <option key={service} value={service}>{service}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor={prefix + "message"}>Votre message</Label>
          <Textarea
            id={prefix + "message"}
            name="Message"
            placeholder="Décrivez votre problème ou votre projet avec le plus de détails possible…"
            className={source === "devis" ? "min-h-[120px]" : "min-h-[150px]"}
            required
          />
        </div>
      </fieldset>

      <Button type="submit" disabled={!ready || sending || status === "accepted"} className="h-12 w-full bg-primary text-lg text-white hover:bg-primary/90">
        {sending ? "Envoi en cours…" : status === "accepted" ? "Demande transmise" : status === "unconfirmed" ? "Réessayer l’envoi" : "Envoyer ma demande"}
      </Button>

      {status === "slow" && (
        <p role="status" className="rounded-lg bg-blue-50 p-3 text-sm text-blue-950">
          La confirmation peut prendre jusqu’à 3 minutes. Gardez cette page ouverte sans renvoyer votre demande.
          En cas d’urgence, appelez le{" "}
          <a className="font-semibold underline" href="tel:+33759046370">07 59 04 63 70</a>.
        </p>
      )}

      {status === "accepted" && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Merci, le service d’envoi a accepté votre demande. Nous vous recontacterons dès que possible.
        </p>
      )}
      {status === "invalid" && (
        <p role="alert" className="text-sm text-red-800">Vérifiez les champs avant l’envoi.</p>
      )}
      {status === "unconfirmed" && (
        <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">
          Nous n’avons pas reçu de confirmation, mais votre demande a peut-être été transmise.
          Votre saisie est conservée. Pour éviter un doublon, appelez le{" "}
          <a className="font-semibold underline" href="tel:+33759046370">07 59 04 63 70</a>{" "}
          avant de la renvoyer.
        </p>
      )}
      <QuoteEmailButton disabled={!ready || sending} />
    </form>
  );
}
