import { QuoteForm } from "@/modules/contact";
import Link from "next/link";
export const metadata = {
  title: "Maintenance locative et petits travaux à Angers",
  description:
    "Conciergeries, agences immobilières, syndics et commerces du Maine-et-Loire : demandez un devis ponctuel ou régulier pour vos sites.",
  alternates: { canonical: "/clients" },
};
export default function Clients() {
  return (
    <>
      <section className="bg-primary text-white py-14 px-5">
        <div className="max-w-5xl mx-auto space-y-5">
          <p className="text-orange-300 uppercase tracking-widest text-sm font-bold">
            Nos clients · Professionnels
          </p>
          <h1 className="text-4xl md:text-5xl font-bold max-w-3xl">
            Un interlocuteur pour entretenir vos logements et locaux à Angers et
            dans le 49
          </h1>
          <p className="text-lg max-w-2xl">
            Une remise en état entre deux locations ou des passages réguliers ?
            Regroupez vos besoins par site pour préparer un devis détaillé.
          </p>
          <a
            href="#partenariat"
            className="inline-block bg-secondary text-primary p-4 rounded-xl font-bold"
          >
            Demander un partenariat
          </a>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-5 py-12 grid gap-8 md:grid-cols-2">
        {[
          [
            "Conciergeries",
            "Avant la prochaine arrivée, listez les poignées à resserrer, le mobilier à réparer et les petites fuites à examiner. Indiquez la fenêtre entre les séjours.",
          ],
          [
            "Agences immobilières",
            "Après l’état des lieux, regroupez montage de meubles, fixation de TV et réparations par logement. Précisez qui valide les travaux.",
          ],
          [
            "Syndics",
            "Pour une poignée dans les parties communes ou un éclairage à vérifier, indiquez le bâtiment, l’étage et les conditions d’accès.",
          ],
          [
            "Commerces",
            "Signalez les fixations, le mobilier ou les petites interventions de plomberie ou d’électricité à étudier, avec vos contraintes d’ouverture.",
          ],
        ].map(([name, detail]) => (
          <section key={name}>
            <h2 className="font-bold text-2xl text-primary mb-2">{name}</h2>
            <p className="leading-relaxed text-slate-700">{detail}</p>
          </section>
        ))}
      </div>
      <section id="partenariat" className="scroll-mt-24 bg-slate-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-primary text-3xl font-bold">
            Demander un partenariat
          </h2>
          <p className="my-5">
            Indiquez les zones et la fréquence souhaitées. Le périmètre
            technique, le calendrier et les modalités de suivi, y compris un
            éventuel compte rendu photo autorisé, sont à convenir avant
            intervention.
          </p>
          <div className="rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-200/60">
            <QuoteForm source="contact" professional />
          </div>
          <p className="mt-6">
            Particulier ?{" "}
            <Link className="underline" href="/contact">
              Demander un devis ponctuel
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
