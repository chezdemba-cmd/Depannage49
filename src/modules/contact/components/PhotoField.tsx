"use client";

import { Camera, LoaderCircle, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import { photoLimit } from "../fields";
import styles from "./quote.module.css";

// Budget de transfert mobile, indépendant de la limite de sécurité de l’API.
const targetBytes = 250_000;

async function prepareImage(file: File) {
  if (!["image/jpeg", "image/png"].includes(file.type) || !file.size || file.size > 10_000_000)
    throw new Error("Choisissez une photo JPEG ou PNG de 10 Mo maximum.");
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    function paint(max: number) {
      const ratio = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
      canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error();
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    }
    const mustResize = file.size > photoLimit || bitmap.width * bitmap.height > 25_000_000;
    let output: File | null = mustResize ? null : file;
    if (mustResize || file.size > targetBytes) {
      // Repartir du bitmap original pour éviter de recomprimer la première passe.
      for (const [edge, quality] of [[1600, 0.80], [1280, 0.75]] as const) {
        paint(edge);
        const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/jpeg", quality));
        if (blob?.size && blob.type === "image/jpeg" && blob.size <= photoLimit &&
            (!output || blob.size < output.size)) {
          output = new File([blob], "photo.jpg", { type: "image/jpeg" });
        }
        if (output && output.size <= targetBytes) break;
      }
    }
    if (!output) throw new Error();
    paint(140);
    return { file: output, preview: canvas.toDataURL("image/jpeg", 0.8), resized: output !== file };
  } finally {
    bitmap.close();
  }
}

export function PhotoField({ onChange, error }: {
  onChange: (file: File | null, busy: boolean, problem?: string) => void;
  error?: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function select(file: File) {
    setBusy(true);
    setPreview("");
    onChange(null, true);
    try {
      const result = await prepareImage(file);
      setPreview(result.preview);
      setMessage(result.resized ? "Photo réduite pour l’envoi" : "Photo ajoutée");
      onChange(result.file, false);
    } catch (e) {
      if (input.current) input.current.value = "";
      onChange(null, false, e instanceof Error && e.message.startsWith("Choisissez") ?
        e.message : "Photo illisible. Essayez un autre JPEG ou PNG.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className={styles.upload}>
        <label>
          <input ref={input} type="file" name="photo" className="sr-only" accept="image/jpeg,image/png"
            disabled={busy} aria-invalid={!!error} aria-describedby={error ? id + " " + id + "-error" : id} onChange={event => {
              const file = event.currentTarget.files?.[0];
              if (file) void select(file);
            }} />
          {busy ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : preview ?
            <span className={styles.preview} style={{ backgroundImage: "url(" + preview + ")" }} /> :
            <Camera size={23} aria-hidden="true" />}
          <span>
            <strong>{busy ? "Préparation…" : preview ? message : "Ajouter une photo"}</strong>
            <small>{preview ? "Choisir une autre photo" : "Facultatif · JPEG ou PNG, 10 Mo max."}</small>
          </span>
        </label>
        {(preview || error) && <button type="button" aria-label="Retirer la photo" onClick={() => {
          if (input.current) input.current.value = "";
          setPreview("");
          onChange(null, false);
          input.current?.focus();
        }}><X size={20} /></button>}
      </div>
      <p className={styles.help} id={id}>Sans visage ni document privé. {preview && "L’envoi se termine sur FormSubmit."}</p>
      {error && <p id={id + "-error"} className={styles.error} role="alert">{error} Utilisez la croix pour continuer sans photo.</p>}
    </div>
  );
}
