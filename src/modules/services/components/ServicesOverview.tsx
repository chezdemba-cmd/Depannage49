"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { getServicesList } from "@/modules/services";

const services = getServicesList();

export function ServicesOverview() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-orange-800 font-semibold uppercase tracking-wider text-sm mb-2">Nos Domaines d&apos;Intervention</h2>
          <h3 className="text-3xl md:text-4xl font-bold font-heading text-primary">Une expertise technique complète</h3>
          <p className="text-muted-foreground mt-4 text-lg">Des solutions sur-mesure pour tous vos besoins en maintenance, installation et dépannage.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div key={service.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
              <Link href={`/services/${service.id}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-border/50 hover:border-secondary/50 group">
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className={`h-7 w-7 ${service.color}`} />
                    </div>
                    <h4 className="text-xl font-bold font-heading mb-3 text-primary group-hover:text-orange-800 transition-colors">{service.title}</h4>
                    <p className="text-muted-foreground line-clamp-3">{service.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
