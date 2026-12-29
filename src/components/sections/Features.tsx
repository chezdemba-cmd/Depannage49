import Link from "next/link";
export function Features() {
  return (
    <section className="px-5 py-16 bg-slate-50 text-primary">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Quel budget prévoir ?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            [
              "Intervention sur mesure",
              "Pour fixer une télévision, indiquez la taille de l’écran, le type de mur et si vous avez déjà le support.",
            ],
            [
              "Déplacement et minimum",
              "Précisez la commune et les accès pour faire chiffrer le déplacement, la main-d’œuvre, les pièces et tout minimum de facturation applicable.",
            ],
            [
              "Urgence ou visite planifiée",
              "Appelez pour vérifier les disponibilités et toute majoration éventuelle. Demandez le montant total avant de donner votre accord.",
            ],
          ].map(([title, detail]) => (
            <div
              key={title}
              className="bg-white rounded-xl border-t-4 border-secondary p-6"
            >
              <h3 className="font-bold text-xl mb-2">{title}</h3>
              <p className="leading-relaxed text-slate-700">{detail}</p>
            </div>
          ))}
        </div>
        <Link
          className="inline-block mt-6 font-semibold underline"
          href="/clients"
        >
          Plusieurs sites ? Préparer un devis de maintenance
        </Link>
      </div>
    </section>
  );
}
