import type { MetadataRoute } from 'next';
import { chamber } from '@/lib/chamber';

const routes = ['', '/explore', '/events', '/membership', '/volunteer', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: `${chamber.siteUrl}${path}` }));
}
