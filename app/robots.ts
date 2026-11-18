import type { MetadataRoute } from 'next';
import { chamber } from '@/lib/chamber';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${chamber.siteUrl}/sitemap.xml`,
  };
}
