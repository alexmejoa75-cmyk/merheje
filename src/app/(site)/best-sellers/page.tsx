import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ProductCard from '@/components/ProductCard';
import SectionHeading from '@/components/SectionHeading';
import { getCatalogContext } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Best Sellers y productos destacados',
  description: 'Los más vendidos de Unhex según el catálogo oficial 2024 y una selección de productos destacados de Merheje, Curvex y Flow.',
  alternates: { canonical: '/best-sellers' },
};

export default async function BestSellers() {
  const { brands, lines, products } = await getCatalogContext();
  const lineName = Object.fromEntries(lines.map((l) => [l.slug, l.name]));
  const best = products.filter((p) => p.isBestSeller);
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Best Sellers', href: '/best-sellers' }]}
        eyebrow="Best Sellers"
        title="Los productos más elegidos"
        intro={<p>Mostramos como «más vendidos» solo los productos que la empresa identifica así en su catálogo oficial. No publicamos rankings ni posiciones porque no hay datos públicos de ventas. Para el resto de las marcas mostramos productos destacados.</p>}
      />
      {best.length > 0 && (
        <section className="container-x py-14 md:py-20">
          <SectionHeading eyebrow="Catálogo oficial 2024" title="Merheje Unhex: los más vendidos" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {best.map((p) => <ProductCard key={p.slug} product={p} brand={brands.find((b) => b.slug === p.brandSlug)} lineName={lineName[p.lineSlug]} />)}
          </div>
        </section>
      )}
      {brands.map((b) => {
        const list = products.filter((p) => p.brandSlug === b.slug && p.isFeatured && !p.isBestSeller);
        if (!list.length) return null;
        return (
          <section key={b.slug} className="container-x border-t border-line py-14 md:py-20">
            <SectionHeading eyebrow={b.name} title="Productos destacados" />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {list.map((p) => <ProductCard key={p.slug} product={p} brand={b} lineName={lineName[p.lineSlug]} />)}
            </div>
          </section>
        );
      })}
    </>
  );
}
