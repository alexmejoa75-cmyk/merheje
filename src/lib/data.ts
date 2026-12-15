import 'server-only';
import { cache } from 'react';
import * as seed from '@/data/seed';
import type { SiteSettings } from '@/data/types';

/**
 * Fuente de datos: archivos locales en src/data/seed.ts (sin base de datos).
 * Para editar el catálogo, modificar ese archivo y volver a publicar.
 */
const byPublished = <T extends { published?: boolean }>(xs: T[]) => xs.filter((x) => x.published !== false);
const bySort = <T extends { sort: number }>(xs: T[]) => [...xs].sort((a, b) => a.sort - b.sort);

export const getBrands = cache(async () => bySort(byPublished(seed.brands)));
const brandOrder = Object.fromEntries(seed.brands.map((b) => [b.slug, b.sort]));
export const getLines = cache(async () => [...seed.lines].sort((a, b) => (brandOrder[a.brandSlug] ?? 9) - (brandOrder[b.brandSlug] ?? 9) || a.sort - b.sort));
export const getCategories = cache(async () => bySort(seed.categories));
export const getProducts = cache(async () => bySort(byPublished(seed.products)));
export const getNews = cache(async () => [...byPublished(seed.news)].sort((a, b) => b.date.localeCompare(a.date)));
export const getMilestones = cache(async () => seed.milestones);
export const getDistributors = cache(async () => [...seed.distributors].sort((a, b) => a.name.localeCompare(b.name)));
export const getCatalogs = cache(async () => byPublished(seed.catalogs));
export const getSettings = cache(async (): Promise<SiteSettings> => seed.settings);

export async function getBrand(slug: string) {
  return (await getBrands()).find((b) => b.slug === slug) ?? null;
}
export async function getProduct(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug) ?? null;
}
export async function getNewsItem(slug: string) {
  return (await getNews()).find((n) => n.slug === slug) ?? null;
}

export async function getCatalogContext() {
  const [brands, lines, categories, products] = await Promise.all([getBrands(), getLines(), getCategories(), getProducts()]);
  const brandSlugs = new Set(brands.map((b) => b.slug));
  return { brands, lines, categories, products: products.filter((p) => brandSlugs.has(p.brandSlug)) };
}
