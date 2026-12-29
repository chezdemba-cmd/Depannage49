import { Hero } from "@/components/sections/Hero";
import { ServicesOverview } from "@/modules/services";
import { Features } from "@/components/sections/Features";
import { ContactCTA } from "@/components/sections/ContactCTA";

import { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Dépannage, petits travaux et maintenance à Angers (49)",
  description: "Réparations, montage de meubles et maintenance locative à Angers et en Maine-et-Loire. Appelez pour une urgence ou demandez un devis ponctuel ou régulier.",
  openGraph: {
    title: "Dépannage, petits travaux et maintenance à Angers (49)",
    description: "Réparations, montage de meubles et maintenance locative à Angers et en Maine-et-Loire. Appelez pour une urgence ou demandez un devis ponctuel ou régulier.",
    url: './',
  }
};

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Features />
      <ContactCTA />
    </>
  );
}
