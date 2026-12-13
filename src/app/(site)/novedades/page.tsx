import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import { getCatalogContext, getNews } from '@/lib/data';
import { formatDate } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Novedades y lanzamientos',
  description: 'Lanzamientos y noticias de Merheje, Unhex y Curvex: nuevos alicates, conjuntos, la línea Baby & Kids y la Línea X de Unhex.',
  alternates: { canonical: '/novedades' },
};

export default async function Novedades() {
  const [news, { brands, lines, products }] = await Promise.all([getNews(), getCatalogContext()]);
  const lineName = Object.fromEntries(lines.map((l) => [l.slug, l.name]));
  const launches = products.filter((p) => p.isNew);
  return (
    <>
      <PageHero crumbs={[{ name: 'Novedades', href: '/novedades' }]} eyebrow="Novedades" title="Lanzamientos y noticias" />
      <section className="container-x py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {news.map((n) => (
            <article key={n.slug} className="group relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-line bg-white">
                <Image src={n.image} alt="" fill sizes="(min-width:768px) 30vw, 90vw" className="object-contain p-6 transition-transform duration-700 group-hover:scale-105" />
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted"><time dateTime={n.date}>{formatDate(n.date)}</time></p>
              <h2 className="font-display mt-2 text-xl font-medium leading-snug"><Link href={`/novedades/${n.slug}`} className="after:absolute after:inset-0">{n.title}</Link></h2>
              <p className="mt-2 text-sm text-muted">{n.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
      {launches.length > 0 && (
        <section className="bg-white py-14 md:py-20">
          <div className="container-x">
            <SectionHeading eyebrow="Catálogo 2024" title="Lanzamientos" />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {launches.map((p) => <ProductCard key={p.slug} product={p} brand={brands.find((b) => b.slug === p.brandSlug)} lineName={lineName[p.lineSlug]} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
