import { siteOrigin, businessId } from '@/lib/site';
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  alternates: {
    canonical: '/',
  },
  title: {
    default: "DÉPANNAGE 49 | Entreprise multiservices de maintenance technique à Angers",
    template: "%s | DÉPANNAGE 49"
  },
  description: "Dépannage 49, votre entreprise multiservices de maintenance technique dans le Maine-et-Loire (49). Plomberie, électricité, chauffage, climatisation, serrurerie, vitrerie. Dépannage d'urgence à Angers et alentours.",
  keywords: ["dépannage Angers", "dépannage 49", "maintenance technique Angers", "entreprise multiservices Angers", "plombier Angers", "électricien Angers", "chauffagiste Angers", "serrurier Angers", "Maine-et-Loire"],
  authors: [{ name: "DÉPANNAGE 49" }],
  openGraph: {
    title: "DÉPANNAGE 49 | Entreprise multiservices de maintenance technique à Angers",
    description: "Dépannage 49, votre entreprise multiservices de maintenance technique dans le Maine-et-Loire (49). Plomberie, électricité, chauffage, climatisation, serrurerie, vitrerie. Dépannage d'urgence à Angers et alentours.",
    url: './',
    siteName: 'Dépannage 49',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "DÉPANNAGE 49 | Entreprise multiservices de maintenance technique à Angers",
    description: "Dépannage 49, votre entreprise multiservices de maintenance technique dans le Maine-et-Loire (49). Plomberie, électricité, chauffage, climatisation, serrurerie, vitrerie. Dépannage d'urgence à Angers et alentours.",
  },
};

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuoteModal } from "@/modules/contact";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': businessId,
              name: 'DÉPANNAGE 49',
              url: siteOrigin,
              telephone: '+33759046370',
              email: '49depannage@gmail.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Place Jean Vilar',
                postalCode: '49000',
                addressLocality: 'Angers',
                addressCountry: 'FR',
              },
              areaServed: 'Maine-et-Loire',
              description: 'Dépannage, petits travaux et maintenance à Angers et dans le Maine-et-Loire',
            }),
          }}
        />
        <Header />
        <main className="flex-1 mt-[80px]">
          {children}
        </main>
        <Footer />
        <nav aria-label="Contact rapide" className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 text-center font-semibold text-sm text-white bg-primary pb-[env(safe-area-inset-bottom)]"><a href="tel:+33759046370" className="py-4 bg-secondary text-primary">Appeler</a><a href="#devis" className="py-4">Devis</a><a className="py-4 border-l border-white/30" href="https://wa.me/33759046370">WhatsApp</a></nav>
        <QuoteModal />
      </body>
    </html>
  );
}
