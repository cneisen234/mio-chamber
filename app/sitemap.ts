import type { MetadataRoute } from 'next';
import { chamber } from '@/lib/chamber';
import { eventPages } from '@/lib/eventPages';
import { townStops, trailStops, waterStops } from '@/lib/guide';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/visitors-guide',
    ...[...trailStops, ...townStops, ...waterStops].map((s) => s.href), // the last is /events
    ...eventPages.map((e) => `/events/${e.slug}`),
    '/membership',
    '/volunteer',
    '/about',
    '/contact',
  ];
  return paths.map((path) => ({ url: `${chamber.siteUrl}${path}` }));
}
