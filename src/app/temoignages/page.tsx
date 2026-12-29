export const metadata = {
  title: "Retour sur une intervention à Angers",
  description: "Transmettre votre retour à Dépannage 49 après des travaux.",
  alternates: { canonical: "/temoignages" },
  robots: { index: false },
};
const avis: { texte: string; service: string }[] = [];
export default function Page() {
  return (
    <section className="max-w-3xl mx-auto py-16 px-5 space-y-6">
      <h1 className="text-4xl font-bold text-primary">
        Votre avis après intervention
      </h1>
      {avis.map((a) => (
        <blockquote key={a.texte}>
          {a.texte}
          <footer>{a.service}</footer>
        </blockquote>
      ))}
      <p>
        Le devis était-il clair ? La réparation répond-elle à votre besoin ?
        Indiquez la prestation et ce que nous pourrions améliorer, sans données
        personnelles de tiers.
      </p>
      <a
        className="underline"
        href="mailto:49depannage@gmail.com?subject=Retour%20intervention"
      >
        Écrire à Dépannage 49
      </a>
    </section>
  );
}
