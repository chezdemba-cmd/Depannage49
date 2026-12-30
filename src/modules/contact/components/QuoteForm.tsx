"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, useId, type FormEvent, type InputHTMLAttributes } from "react";
import { preconnect } from "react-dom";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, CalendarDays, Check, CheckCircle2, ChevronDown, Clock3, Home, LoaderCircle, MapPin, MessageCircle, Pencil, Phone, Send, Zap } from "lucide-react";
import { QuoteEmailButton } from "./QuoteEmailButton";
import { PhotoField } from "./PhotoField";
import { ServiceArt } from "./ServiceArt";
import styles from "./quote.module.css";
import { quoteAddress } from "../quoteEmail";
import { services, profiles, urgency, photoLimit, type QuoteSource, type QuoteResult } from "../fields";
import { validateQuote } from "../validation";

type Errors = Record<string, string>;
type Status = "idle" | "sending" | "slow" | "handoff" | QuoteResult;
const serviceKey = "Service concerné";
const placeKey = "Commune ou adresse";
const pages = ["Besoin", "Intervention", "Contact"];
const questions = ["De quoi avez-vous besoin ?", "Parlez-nous du problème", "Comment vous joindre ?"];
const examples: Record<string, string> = {
  "Plomberie": "Une fuite sous l’évier depuis ce matin…",
  "Électricité": "Le disjoncteur saute quand j’allume le four…",
  "Montage et fixations": "Je voudrais fixer une étagère sur un mur en plâtre…",
  "Réparation de mobilier": "La porte de mon placard ne ferme plus…",
  "Maintenance locative": "Je cherche un suivi régulier pour mes logements…",
  "Chauffage / Climatisation": "Un radiateur reste froid malgré la purge…",
  "Serrurerie": "La clé tourne difficilement dans la serrure…",
  "Vitrerie": "Le double vitrage de ma fenêtre est fissuré…",
};
const groupFor = (key: string) => key === serviceKey ? 0 :
  [placeKey, "Urgence", "Message", "photo"].includes(key) ? 1 : 2;

function Field({ label, error, ...props }: InputHTMLAttributes<HTMLInputElement> & {label: string; error?: string}) {
  const id = useId();
  return <label className={styles.label}>
    {label}
    <input required maxLength={180} {...props} aria-invalid={!!error} aria-describedby={error ? id : undefined} />
    {error && <span className={styles.error} id={id}>{error}</span>}
  </label>;
}

function submitPhoto(prepared: FormData) {
  const file = prepared.get("attachment");
  if (!(file instanceof File) || !file.size || file.type !== "image/jpeg" ||
      prepared.get("_next") !== window.location.origin + "/contact/retour" ||
      prepared.get("_captcha") !== "true") throw new Error("Préparation incomplète");
  const form = document.createElement("form");
  form.hidden = true;
  form.method = "post";
  form.enctype = "multipart/form-data";
  form.action = "https://formsubmit.co/" + quoteAddress;
  for (const [name, value] of prepared) {
    if (typeof value !== "string") continue;
    const field = document.createElement("textarea");
    field.name = name;
    field.value = value;
    form.append(field);
  }
  const transfer = new DataTransfer();
  transfer.items.add(file);
  const input = document.createElement("input");
  input.type = "file";
  input.name = "attachment";
  input.files = transfer.files;
  if (input.files?.[0]?.size !== file.size) throw new Error("Photo absente");
  form.append(input);
  document.body.append(form);
  try {
    form.submit();
  } finally {
    form.remove();
  }
}

async function submitOnline(
  data: FormData,
  source: QuoteSource,
  onSlow: () => void,
  onInvalid: (errors: Errors) => void,
): Promise<QuoteResult | "handoff"> {
  const photo = data.get("photo");
  if (
    photo instanceof File &&
    photo.size &&
    (photo.size > photoLimit ||
      !["image/png", "image/jpeg"].includes(photo.type))
  )
    return "photo";
  data.set("source", source);
  // Préparer la connexion externe pendant le contrôle du JPEG, seulement après le clic.
  if (photo instanceof File && photo.size) preconnect("https://formsubmit.co");
  const timer = setTimeout(onSlow, 10000);
  try {
    const r = await fetch("/api/devis", {
      method: "POST",
      body: data,
      headers: { "X-Quote": "1" },
      redirect: "error",
      signal: AbortSignal.timeout(185000),
    });
    if (r.ok && photo instanceof File && photo.size) {
      if (r.headers.get("X-Quote") !== "prepared") return "unconfirmed";
      submitPhoto(await r.formData());
      return "handoff";
    }
    if (r.status === 413) return "photo";
    if (r.status === 429) return "busy";
    const { result, errors } = await r.json();
    if (result === "invalid" && errors && typeof errors === "object") onInvalid(errors);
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
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [pro, setPro] = useState(professional);
  const [when, setWhen] = useState(urgency[0]);
  const [place, setPlace] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const ready = useSyncExternalStore(subscribe, inBrowser, onServer);
  const pending = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const notice = useRef<HTMLParagraphElement>(null);
  const id = useId();
  const sending = status === "sending" || status === "slow" || status === "handoff";
  const done = status === "accepted";

  useEffect(() => {
    if (status !== "handoff") return;
    const reset = () => setStatus("unconfirmed");
    const timeout = window.setTimeout(reset, 185000);
    window.addEventListener("pageshow", reset);
    window.addEventListener("securitypolicyviolation", reset);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("pageshow", reset);
      window.removeEventListener("securitypolicyviolation", reset);
    };
  }, [status]);
  useEffect(() => {
    if (!sending && status !== "idle" && status !== "photo") notice.current?.focus();
  }, [status, sending]);


  const [focusRequest, requestFocus] = useState<{field?: string} | null>(null);
  function move(next: number, field?: string) {
    setStep(next);
    requestFocus({field});
  }

  useLayoutEffect(() => {
    if (!focusRequest) return;
    const inputs = formRef.current?.querySelectorAll<HTMLElement>("[name]");
    const problem = Array.from(inputs ?? []).find(el => el.getAttribute("name") === focusRequest.field);
    const target = problem || heading.current;
    target?.focus({ preventScroll: true });
    const region = problem?.closest("label") || (problem ? target : formRef.current);
    region?.scrollIntoView({ block: problem ? "center" : "start", behavior: "instant" });
  }, [focusRequest]);

  function showProblems(issues: Errors, through: number) {
    const keys = Object.keys(issues).filter(k => groupFor(k) <= through);
    const first = Array.from(formRef.current?.querySelectorAll<HTMLElement>("[name]") ?? [])
      .map(el => el.getAttribute("name") || "").find(k => keys.includes(k));
    setErrors({ ...Object.fromEntries(keys.map(k => [k, issues[k]])), ...(issues.photo && {photo: issues.photo}) });
    if (first) move(groupFor(first), first);
    return !keys.length;
  }

  function check(data: FormData) {
    const issues = validateQuote(data).errors;
    if (errors.photo) issues.photo = errors.photo;
    return showProblems(issues, step);
  }

  function changed(name: string) {
    if (pending.current) return;
    if (status !== "idle") setStatus("idle");
    setErrors(prev => {
      if (!(name in prev)) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || pending.current || sending || done || preparing) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!check(data)) return;
    if (step < 2) {
      move(step + 1);
      return;
    }
    data.delete("photo");
    if (photo) data.set("photo", photo, "photo" + (photo.type === "image/png" ? ".png" : ".jpg"));
    pending.current = true;
    setStatus("sending");
    try {
      const result = await submitOnline(data, source, () => setStatus("slow"), issues => showProblems(issues, 2));
      if (result === "accepted") {
        form.reset();
        setPhoto(null);
        setPlace("");
        setService("");
        setWhen(urgency[0]);
        setPro(professional);
      }
      if (result === "photo") {
        showProblems({ photo: "Retirez ou remplacez cette photo. Le serveur n’a pas pu la lire." }, 2);
      }
      setStatus(result);
    } finally {
      pending.current = false;
    }
  }

  if (done) return (
    <div className={styles.success}>
      <CheckCircle2 aria-hidden="true" size={48} />
      <h3>Merci pour votre demande !</h3>
      <p tabIndex={-1} ref={notice} role="status">Le service d’envoi a accepté votre demande. Notre équipe pourra vous confirmer sa réception.</p>
      <a href="tel:+33759046370">Appeler le 07 59 04 63 70</a>
      <button type="button" onClick={() => { setStatus("idle"); move(0); }}>Faire une autre demande</button>
    </div>
  );

  return (
    <form className={styles.form} ref={formRef} action="/api/devis" method="POST" encType="multipart/form-data"
      noValidate onSubmit={submit}
      onInput={e => changed((e.target as HTMLInputElement).name)}>
      <input type="text" name="_honey" tabIndex={-1} maxLength={180} autoComplete="off" hidden />
      <ol className={styles.steps} aria-label="Étapes du devis">
        {pages.map((title, i) => <li key={title} aria-current={step === i ? "step" : undefined} data-active={i <= step}>
          <span>{i < step ? <Check size={14} strokeWidth={3} /> : i + 1}</span>{title}
        </li>)}
      </ol>
      <h3 className={styles.title} ref={heading} tabIndex={-1}>
        <span className="sr-only">Étape {step + 1} sur 3. </span>{questions[step]}
      </h3>
      <fieldset disabled={sending || !ready} className={styles.fields}>
        <div hidden={step !== 0} className={styles.page}>
          <div className={styles.tiles} role="radiogroup" aria-label="Service concerné" aria-required="true">
            {services.map(name => <label key={name}>
              <input type="radio" name={serviceKey} className="sr-only" required value={name}
                checked={service === name} onChange={() => { setService(name); changed(serviceKey); }}
                aria-describedby={errors[serviceKey] ? id + "service" : undefined} />
              <ServiceArt name={name} />
              <span>{name === "Chauffage / Climatisation" ? "Chauffage et clim" : name === "Réparation de mobilier" ? "Réparation mobilier" : name}</span>
              {service === name && <i><Check size={14} strokeWidth={3} /></i>}
            </label>)}
          </div>
          {errors[serviceKey] && <p className={styles.error} role="alert" id={id + "service"}>{errors[serviceKey]}</p>}
        </div>

        <div hidden={step !== 1} className={styles.page}>
          <Field label="Commune ou adresse d’intervention" name={placeKey} autoComplete="address-level2"
            value={place} onChange={e => setPlace(e.target.value)} placeholder="Ex. Angers, quartier Lafayette" error={errors[placeKey]} />
          <fieldset>
            <legend className={styles.legend}>Quand intervenir ?</legend>
            <div className={styles.choices}>
              {urgency.map((name, i) => {
                const Icon = [CalendarDays, Zap, Clock3][i];
                return <label key={name}>
                  <input type="radio" name="Urgence" value={name} checked={when === name}
                    className="sr-only" onChange={() => setWhen(name)} />
                  <Icon aria-hidden="true" size={17} />{name}
                </label>;
              })}
            </div>
            {when === "Urgent" && <a className={styles.urgent} href="tel:+33759046370"><Phone size={15} /> Vérifier la disponibilité au 07 59 04 63 70</a>}
          </fieldset>
          <label className={styles.label}>Que faut-il faire ?
            <textarea required name="Message" maxLength={3000} rows={3}
              placeholder={examples[service] || "Décrivez le problème et ce que vous souhaitez faire…"}
              aria-invalid={!!errors.Message} aria-describedby={errors.Message ? id + "message" : undefined} />
            {errors.Message && <span className={styles.error} id={id + "message"}>{errors.Message}</span>}
          </label>
          <PhotoField error={errors.photo} onChange={(file, busy, problem) => {
            setPhoto(file);
            setPreparing(busy);
            if (problem) setErrors(prev => ({ ...prev, photo: problem }));
            else changed("photo");
          }} />
        </div>

        <div hidden={step !== 2} className={styles.page}>
          <div className={styles.summary}>
            <MapPin aria-hidden="true" size={19} />
            <span><strong>{service} · {when}</strong><br />{place}{photo && " · 1 photo"}</span>
            <button type="button" onClick={() => move(1)} aria-label="Modifier l’intervention"><Pencil size={17} /></button>
          </div>
          <div className={styles.choices} role="radiogroup" aria-label="Vous êtes">
            {profiles.map((name, i) => <label key={name}>
              <input type="radio" name="Profil" value={name} checked={pro === !!i} className="sr-only"
                onChange={() => { setPro(!!i); setErrors({}); }} />
              {i ? <BriefcaseBusiness aria-hidden="true" size={18} /> : <Home aria-hidden="true" size={18} />}{name}
            </label>)}
          </div>
          <fieldset hidden={!pro} disabled={!pro} className={styles.company}>
            <Field label="Entreprise ou organisme" name="Entreprise" autoComplete="organization" error={errors.Entreprise} />
            <div className={styles.pair}>
              <Field label="Logements ou sites" name="Logements ou sites" type="number" inputMode="numeric"
                min={1} max={999999} placeholder="Ex. 3" error={errors["Logements ou sites"]} />
              <Field label="Fréquence" name="Fréquence" placeholder="Ex. Ponctuelle" error={errors.Fréquence} />
            </div>
          </fieldset>
          <div className={styles.pair}>
            <Field name="Prénom" label="Prénom" autoComplete="given-name" error={errors.Prénom} />
            <Field name="Nom" label="Nom" autoComplete="family-name" error={errors.Nom} />
          </div>
          <div className={styles.pair}>
            <Field label="Téléphone" name="Téléphone" type="tel" autoComplete="tel" placeholder="06 00 00 00 00" error={errors.Téléphone} />
            <Field label="E-mail" name="email" autoComplete="email" type="email" placeholder="vous@exemple.fr" error={errors.email} />
          </div>
          <p className={styles.help}>Tous les champs sont requis. Vos coordonnées servent à vous répondre.
            {photo && " Avec votre photo, vous terminerez l’envoi sur FormSubmit."}</p>
        </div>
        <div className={styles.actions}>
          {step > 0 && <button className={styles.back} type="button" onClick={() => { setStatus("idle"); move(step - 1); }} aria-label="Retour à l’étape précédente">
            <ArrowLeft size={20} /><span>Retour</span>
          </button>}
          <button type="submit" className={styles.next} disabled={sending || !ready || preparing}>
            {sending ? <><LoaderCircle className="animate-spin" size={18} />
              {status === "handoff" ? "Ouverture de FormSubmit…" : photo ? "Vérification de la photo…" : "Envoi en cours…"}
            </> :
              step < 2 ? <>Continuer <ArrowRight size={20} /></> :
                <>{status === "unconfirmed" ? "Réessayer l’envoi" : "Envoyer ma demande"} <Send aria-hidden="true" size={17} /></>}
          </button>
        </div>
      </fieldset>
      {status === "handoff" && <p className={styles.notice} role="status">Photo prête. Gardez cette page ouverte et terminez la vérification sur FormSubmit si elle apparaît. Ne renvoyez pas le formulaire.</p>}
      {status === "slow" && <p role="status" className={styles.notice}>L’envoi peut prendre jusqu’à 3 minutes. Gardez cette page ouverte sans renvoyer votre demande.</p>}
      {["busy", "invalid", "unconfirmed"].includes(status) &&
        <p ref={notice} tabIndex={-1} role="alert" className={styles.notice}>
          {status === "busy" ? "Trop de demandes. Patientez une minute ou appelez-nous." :
            status === "invalid" ? "Vérifiez les champs signalés. Votre saisie est conservée." :
              <>Envoi non confirmé. Votre saisie est conservée. Pour éviter un doublon, <a href="tel:+33759046370">appelez le 07 59 04 63 70</a> avant de réessayer.</>}
        </p>}
      <noscript>Activez JavaScript ou appelez le 07 59 04 63 70 pour demander votre devis.</noscript>
      {(source === "devis" || professional) && <div className={styles.alternatives}>
        <a href="tel:+33759046370"><Phone size={15} aria-hidden="true" /> Appeler</a>
        <a href="https://wa.me/33759046370" target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>
      </div>}
      {step === 2 && <details className={styles.email}>
        <summary>Préférer un brouillon par e-mail <ChevronDown size={16} /></summary>
        <QuoteEmailButton disabled={!ready || sending} validate={check} />
      </details>}
    </form>
  );
}
