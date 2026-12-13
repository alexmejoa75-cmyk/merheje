import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import BrandCard from '@/components/BrandCard';
import { Rise } from '@/components/Reveal';
import { getCatalogContext } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Nuestras marcas: Merheje, Unhex, Curvex y Flow',
  description: 'Conocé las marcas del portafolio Merheje: alicates y accesorios de manicura Merheje, cortaúñas Unhex, accesorios para ojos Curvex y medias de compresión Flow.',
  alternates: { canonical: '/marcas' },
};

export default async function Marcas() {
  const { brands, products } = await getCatalogContext();
  return (
    <>
      <PageHero crumbs={[{ name: 'Nuestras marcas', href: '/marcas' }]} eyebrow="Portafolio" title="Nuestras marcas" intro={<p>Cuatro marcas con identidad propia y un mismo origen: la fabricación de precisión de Merheje.</p>} />
      <section className="container-x py-14 md:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((b, k) => (
            <Rise key={b.slug} delay={k * 0.08}>
              <BrandCard brand={b} productCount={products.filter((p) => p.brandSlug === b.slug).length} />
            </Rise>
          ))}
        </div>
      </section>
    </>
  );
}
