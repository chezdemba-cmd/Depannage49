import { siteOrigin } from '@/lib/site';
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Empêche l'indexation de potentiels fichiers ou routes privés
      disallow: ['/private/', '/api/'],
    },
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
