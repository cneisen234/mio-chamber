import type { MetadataRoute } from 'next';
import { chamber } from '@/lib/chamber';
import { eventPages } from '@/lib/eventPages';

const routes = ['', '/visitors-guide', '/visitors-guide/ausable-river', '/visitors-guide/luzerne-boardwalk', '/visitors-guide/wolf-creek-trail', '/visitors-guide/bull-gap-trail', '/visitors-guide/orv-trail', '/visitors-guide/dining', '/visitors-guide/lodging', '/visitors-guide/shopping', '/visitors-guide/lakes', '/visitors-guide/government-offices', '/visitors-guide/super-hatches', '/events', '/membership', '/volunteer', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const events = eventPages.map((e) => `/events/${e.slug}`);
  return [...routes, ...events].map((path) => ({ url: `${chamber.siteUrl}${path}` }));
}
