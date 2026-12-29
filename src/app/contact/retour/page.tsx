import Link from "next/link";

export const metadata = {
  title: "Suivi de votre demande de devis",
  robots: { index: false },
  alternates: { canonical: "/contact/retour" },
};

export default function QuoteReturnPage() {
  return (
    <section className="mx-auto max-w-2xl space-y-6 px-5 py-16">
      <h1 className="font-heading text-3xl font-bold text-primary">Suivi de votre devis avec photo</h1>
      <p>Vous êtes de retour sur Dépannage 49. Seule notre équipe peut confirmer la réception de votre demande et de sa photo.</p>
      <p>En cas de doute ou d’urgence, appelez-nous avant de renvoyer le formulaire pour éviter un doublon.</p>
      <div className="flex flex-wrap gap-5 items-center">
        <a className="rounded-xl bg-secondary px-5 py-3 font-semibold text-primary" href="tel:+33759046370">
          Appeler le 07 59 04 63 70
        </a>
        <Link className="underline" href="/">Retour à l’accueil</Link>
      </div>
    </section>
  );
}
