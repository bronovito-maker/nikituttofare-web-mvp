import { MetadataRoute } from 'next';
import { SEO_BASE_URL } from '@/lib/seo-config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SEO_BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SEO_BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];
}
