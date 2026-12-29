import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-primary text-white text-center px-4 py-12 md:py-24 bg-[radial-gradient(ellipse_at_top_right,#314761,transparent_70%)]">
      <div className="mx-auto max-w-4xl space-y-6">
        <p className="uppercase tracking-widest font-bold text-orange-300 text-sm">
          Dépannage 49
        </p>
        <h1 className="font-heading font-extrabold text-3xl md:text-6xl leading-tight text-balance">
          Dépannage, petits travaux et maintenance{" "}
          <span className="text-secondary">à Angers et dans le 49</span>
        </h1>
        <p className="text-lg text-slate-200 text-balance">
          Une fuite à réparer, un meuble à monter ou plusieurs logements à
          entretenir ? Décrivez votre besoin et précisez la commune.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 font-bold">
          <a
            href="tel:+33759046370"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary text-primary hover:bg-orange-300 p-4"
          >
            <Phone size={19} /> Urgence · 07 59 04 63 70
          </a>
          <a href="#devis" className="rounded-xl p-4 border hover:bg-white/10">
            Demander un devis
          </a>
        </div>
        <Link
          href="/clients"
          className="inline-flex items-center gap-2 underline underline-offset-4 font-medium"
        >
          Professionnels · Organiser un partenariat{" "}
          <ArrowRight className="shrink-0" size={18} />
        </Link>
      </div>
    </section>
  );
}
