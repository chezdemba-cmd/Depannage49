import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { QuoteForm } from "@/modules/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact et devis à Angers",
  description: "Contactez DÉPANNAGE 49 pour une urgence ou un devis de plomberie, électricité, chauffage, climatisation, serrurerie ou vitrerie à Angers et dans le Maine-et-Loire.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-slate-50 py-16 md:py-24 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-6">Contactez-nous</h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Une urgence ? Un projet d&apos;installation ? Remplissez le formulaire ci-dessous ou contactez-nous directement par téléphone ou WhatsApp.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="tel:+33759046370"
                className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto h-14 px-8 text-lg bg-secondary hover:bg-orange-300 text-primary shadow-lg")}
              >
                <Phone className="mr-2 h-5 w-5" />
                Urgence : 07 59 04 63 70
              </a>
              <a 
                href="https://wa.me/33759046370" 
                target="_blank" 
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full sm:w-auto h-14 px-8 text-lg border-[#25D366] text-green-800 hover:bg-green-800 hover:text-white")}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="py-10 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info & Map */}
            <div className="w-full lg:w-1/2 space-y-10">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-4">
                  <MapPin className="h-8 w-8 text-secondary shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-800 mb-2">Adresse</h3>
                    <p className="text-slate-600 text-sm">Place Jean Vilar<br/>49000 Angers, France</p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-4">
                  <Phone className="h-8 w-8 text-secondary shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-800 mb-2">Téléphone</h3>
                    <p className="text-slate-600 text-sm"><a href="tel:+33759046370">07 59 04 63 70</a></p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-4">
                  <Mail className="h-8 w-8 text-secondary shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-800 mb-2">Email</h3>
                    <p className="text-slate-600 text-sm"><a className="break-all" href="mailto:49depannage@gmail.com">49depannage@gmail.com</a></p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-4">
                  <Clock className="h-8 w-8 text-secondary shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-800 mb-2">Horaires</h3>
                    <p className="text-slate-600 text-sm">Lun - Sam : 8h00 - 19h00<br/>Dimanche : Urgences sur appel</p>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 h-[400px]">
                <iframe 
                  src="https://maps.google.com/maps?q=Angers,France&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation DÉPANNAGE 49"
                ></iframe>
              </div>
            </div>

            {/* Form */}
            <div className="w-full min-w-0 lg:w-1/2 order-first lg:order-last">
              <div className="bg-white rounded-3xl p-4 md:p-10 shadow-xl border border-slate-100">
                <h2 className="text-3xl font-bold font-heading text-primary mb-2">Demande de devis en ligne</h2>
                <p className="text-slate-500 mb-8">Précisez le lieu et la nature de votre demande.</p>

                <QuoteForm source="contact" />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
