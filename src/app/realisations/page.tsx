import Link from "next/link";
import Image from "next/image";
export const metadata = {
  title: "Petits travaux et réalisations à Angers",
  description:
    "Préparer une intervention de montage, fixation ou réparation dans le Maine-et-Loire.",
  alternates: { canonical: "/realisations" },
};
const projets: {
  titre: string;
  avant: string;
  apres: string;
  bilan: string;
}[] = [];
export default function Page() {
  return (
    <section className="max-w-3xl mx-auto py-16 px-5 space-y-6">
      <h1 className="text-4xl font-bold text-primary">
        Réalisations et petits travaux
      </h1>
      {projets.map((p) => (
        <article key={p.titre}>
          <h2>{p.titre}</h2>
          {[p.avant, p.apres].map((src, i) => (
            <Image
              key={src}
              src={src}
              width={800}
              height={600}
              alt={p.titre + (i ? " après travaux" : " avant travaux")}
            />
          ))}
          <p>{p.bilan}</p>
        </article>
      ))}
      <h2 className="text-2xl font-bold">Comment préparer votre projet ?</h2>
      <p>
        Pour un montage de meuble, précisez le modèle et la pièce prévue. Pour
        une réparation, une vue du meuble entier puis un détail de la pièce
        abîmée aident à comprendre le problème.
      </p>
      <p>
        Cadrez uniquement la zone concernée, sans visage ni document personnel.
      </p>
      <Link className="underline" href="/contact">
        Décrire mon projet
      </Link>
    </section>
  );
}
