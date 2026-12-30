"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { prepareQuoteEmail, quoteAddress } from "../quoteEmail";

export function QuoteEmailButton({ disabled = false, validate }: { disabled?: boolean; validate?: (data: FormData) => boolean }) {
  const [longMessage, setLongMessage] = useState("");

  function openDraft(form: HTMLFormElement | null) {
    if (!form || (validate ? !validate(new FormData(form)) : !form.reportValidity())) return;

    const service = form.elements.namedItem("Service concerné");
    const label = service instanceof HTMLSelectElement ? service.selectedOptions[0]?.text : undefined;
    const { body, url } = prepareQuoteEmail(new FormData(form), label);

    // Les limites de longueur des liens mailto varient selon les messageries.
    setLongMessage(url.length > 1800 ? body : "");
    window.location.href = url;
  }

  return (
    <div className="space-y-2 text-center">
      <Button
        type="button"
        disabled={disabled}
        variant="outline"
        className="h-12 w-full gap-2 border-primary/30 text-base text-primary"
        onClick={(event) => openDraft(event.currentTarget.form)}
      >
        <Mail aria-hidden="true" />
        Envoyer par e-mail
      </Button>
      <p className="text-sm leading-5 text-slate-600">
        Vérifiez le brouillon dans votre messagerie et ajoutez votre photo avant l’envoi si nécessaire.
      </p>
      {longMessage && (
        <label className="block text-left text-sm text-slate-700">
          Si le brouillon est incomplet, copiez le texte entier ci-dessous.
          <textarea
            readOnly
            value={longMessage}
            onFocus={(event) => event.currentTarget.select()}
            className="mt-2 block h-32 w-full rounded-lg border p-3"
          />
        </label>
      )}
      <p className="text-sm text-slate-600">
        Si rien ne s’ouvre, écrivez à{" "}
        <a className="font-medium text-primary underline" href={`mailto:${quoteAddress}`}>
          {quoteAddress}
        </a>.
      </p>
    </div>
  );
}
