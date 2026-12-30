import { MapPin, Phone, Mail, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { QuoteForm } from "@/modules/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact et devis à Angers",
  description: "Contactez DÉPANNAGE 49 pour une urgence ou un devis de plomberie, électricité, chauffage, climatisation, serrurerie ou vitrerie à Angers et dans le Maine-et-Loire.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-[#f1f5f9] text-primary px-3 sm:px-6 pt-4 sm:pt-10 pb-12">
      <section className="mx-auto max-w-[1110px] grid lg:grid-cols-[.84fr_1.16fr] bg-white rounded-[26px] shadow-[0_12px_42px_#102e5010] overflow-hidden border border-slate-200">
        <div className="relative flex flex-col justify-between bg-[#0b2848] text-white">
          <div className="relative z-10 p-4 sm:p-8 lg:p-10 lg:pb-2">
            <p className="flex items-center gap-1.5 text-orange-300 font-bold text-[11px] sm:text-xs uppercase tracking-[.12em]">
              <MapPin size={16} aria-hidden="true" /> <span className="sm:hidden">Angers · 49</span><span className="hidden sm:inline">Angers et Maine-et-Loire</span>
            </p>
            <h1 className="mt-2 lg:mt-6 text-[25px] leading-[1.07] sm:text-4xl lg:text-[44px] font-bold tracking-[-.04em]">
              <span className="sm:hidden">Votre devis</span>
              <span className="hidden sm:inline">Un coup de main<span className="text-[#ffa64b]"> ?</span></span>
            </h1>
            <p className="mt-3 text-blue-50 text-base leading-relaxed max-w-sm hidden sm:block">
              Décrivez votre besoin en trois étapes. Nous vous recontactons pour préparer votre devis.
            </p>
            <div className="mt-4 lg:mt-7 hidden md:flex flex-wrap gap-x-5 gap-y-3 lg:flex-col lg:items-start text-sm">
              <a className="flex items-center gap-2 lg:gap-3 font-semibold" href="tel:+33759046370">
                <span className="lg:grid lg:place-items-center lg:size-11 lg:rounded-full lg:bg-white/10 text-orange-300">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <span><span className="hidden lg:block text-blue-100 font-normal text-xs mb-0.5">Une urgence ? Appelez-nous</span>
                <span className="lg:text-xl">07 59 04 63 70</span></span>
              </a>
              <a href="https://wa.me/33759046370" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 lg:gap-3 font-semibold hover:underline">
                <span className="lg:grid lg:place-items-center lg:size-11 lg:rounded-full lg:bg-white/10 text-emerald-300">
                  <MessageCircle size={19} aria-hidden="true" />
                </span>
                <span><span className="hidden lg:inline">Écrire sur </span>WhatsApp</span> <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <Image unoptimized src="/angers-depannage.svg" alt="" width={520} height={300}
            className="max-lg:absolute max-lg:bottom-0 max-lg:right-0 max-sm:w-[43%] max-sm:max-w-[146px] sm:max-md:hidden md:max-lg:w-[38%] lg:w-full" />
        </div>
        <div id="demande-devis" className="min-w-0 w-full max-w-[650px] mx-auto self-center">
          <h2 className="sr-only">Demande de devis en ligne</h2>
          <QuoteForm source="contact" />
        </div>
      </section>
      <section className="mx-auto max-w-[1110px] mt-8 sm:mt-12 px-2">
        <h2 className="text-2xl font-bold tracking-tight">Nos coordonnées</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 my-6">
          <div className="flex gap-3"><MapPin aria-hidden="true" /><div>
            <h3 className="font-bold mb-1">Adresse</h3>
            <p className="text-slate-600">Place Jean Vilar<br />49000 Angers, France</p>
          </div></div>
          <div className="flex gap-3"><Clock aria-hidden="true" /><div>
            <h3 className="font-bold mb-1">Horaires</h3>
            <p className="text-slate-600">Lun - Sam : 8h00 - 19h00<br />Dimanche : Urgences sur appel</p>
          </div></div>
          <div className="flex gap-3"><Mail aria-hidden="true" /><div>
            <h3 className="font-bold mb-1">E-mail</h3>
            <a className="underline underline-offset-4" href="mailto:49depannage@gmail.com">49depannage@gmail.com</a>
            <a className="mt-2 block md:hidden font-semibold" href="tel:+33759046370">07 59 04 63 70</a>
          </div></div>
        </div>
        <iframe src="https://maps.google.com/maps?q=Angers,France&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%" height="300" className="rounded-2xl border border-slate-200" loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" title="Localisation DÉPANNAGE 49" />
      </section>
    </div>
  );
}
