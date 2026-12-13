import type { MetadataRoute } from 'next';
import { NOINDEX, abs } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  if (NOINDEX) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/' }], sitemap: abs('/sitemap.xml') };
}
