import { Metadata } from "next";
import { actualitesData } from "@/modules/actualites";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(actualitesData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const article = actualitesData[resolvedParams.slug];
  
  if (!article) {
    return { title: "Article non trouvé" };
  }

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: {
      canonical: `/actualites/${resolvedParams.slug}`,
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      url: `https://depannage49.com/actualites/${resolvedParams.slug}`,
      type: "article",
      ...(article.imageUrl ? { images: [{ url: `https://depannage49.com${article.imageUrl}` }] } : {})
    }
  };
}

export default async function ActualiteDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const article = actualitesData[resolvedParams.slug];

  if (!article) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description: article.description,
            datePublished: article.date,
            dateModified: article.date,
            author: { '@type': 'Organization', name: 'DÉPANNAGE 49' },
            publisher: { '@type': 'Organization', name: 'DÉPANNAGE 49' },
            mainEntityOfPage: `https://depannage49.com/actualites/${resolvedParams.slug}`,
            ...(article.imageUrl ? { image: `https://depannage49.com${article.imageUrl}` } : {}),
          }),
        }}
      />
      <div className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <Link href="/actualites" className="inline-flex items-center text-white/70 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux actualités
            </Link>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-white/20 text-white rounded-full text-sm font-semibold">
                {article.category}
              </span>
              <div className="flex items-center text-white/80 text-sm">
                <Calendar className="w-4 h-4 mr-1" />
                {new Date(article.date).toLocaleDateString('fr-FR')}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold font-heading text-white leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </div>

      {article.imageUrl && (
        <div className="w-full h-[400px] md:h-[500px] relative">
          <Image 
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      <article className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto prose prose-lg prose-slate">
            <p className="text-xl text-slate-500 font-medium leading-relaxed mb-10">
              {article.description}
            </p>
            
            <div className="space-y-6 text-slate-700 leading-relaxed">
              {article.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </article>

      <ContactCTA />
    </>
  );
}
