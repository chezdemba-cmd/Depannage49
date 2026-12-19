import { siteOrigin } from '@/lib/site';
import { MetadataRoute } from 'next';
import { villesData } from '@/modules/villes';
import { servicesData } from '@/modules/services';
import { actualitesData } from '@/modules/actualites';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteOrigin,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${siteOrigin}/entreprise`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteOrigin}/pourquoi-nous`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteOrigin}/services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteOrigin}/clients`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteOrigin}/realisations`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteOrigin}/temoignages`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${siteOrigin}/actualites`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${siteOrigin}/contact`,
      changeFrequency: 'yearly',
      priority: 0.9,
    },
    {
      url: `${siteOrigin}/mentions-legales`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${siteOrigin}/confidentialite`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = Object.keys(servicesData).map((slug) => ({
    url: `${siteOrigin}/services/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const villePages: MetadataRoute.Sitemap = Object.keys(villesData).map((slug) => ({
    url: `${siteOrigin}/villes/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const actualitePages: MetadataRoute.Sitemap = Object.values(actualitesData).map((article) => ({
    url: `${siteOrigin}/actualites/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: 'yearly',
    priority: 0.5,
  }));

  return [...staticPages, ...servicePages, ...villePages, ...actualitePages];
}
