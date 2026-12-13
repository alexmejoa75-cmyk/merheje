import type { MetadataRoute } from 'next';
import { getBrands, getNews, getProducts } from '@/lib/data';
import { abs } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [brands, products, news] = await Promise.all([getBrands(), getProducts(), getNews()]);
  const stat = ['/', '/nosotros', '/marcas', '/productos', '/best-sellers', '/novedades', '/donde-comprar', '/distribuidores', '/contacto'];
  return [
    ...stat.map((p) => ({ url: abs(p), changeFrequency: 'monthly' as const, priority: p === '/' ? 1 : 0.7 })),
    ...brands.map((b) => ({ url: abs(`/marcas/${b.slug}`), changeFrequency: 'monthly' as const, priority: 0.8 })),
    ...products.map((p) => ({ url: abs(`/productos/${p.slug}`), changeFrequency: 'monthly' as const, priority: 0.6, images: p.images.map(abs) })),
    ...news.map((n) => ({ url: abs(`/novedades/${n.slug}`), lastModified: n.date, changeFrequency: 'yearly' as const, priority: 0.5 })),
  ];
}
