import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHero from '@/components/PageHero';
import CatalogExplorer from '@/components/catalog/CatalogExplorer';
import { getCatalogContext, getCatalogs } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Productos: catálogo completo',
  description: 'Catálogo completo de Merheje, Unhex, Curvex y Flow: alicates, cortaúñas, pinzas, tijeras, limas, conjuntos, pestañas y medias. Buscá y filtrá por marca, categoría y línea.',
  alternates: { canonical: '/productos' },
};

export default async function Productos() {
  const [ctx, catalogs] = await Promise.all([getCatalogContext(), getCatalogs()]);
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Productos', href: '/productos' }]}
        eyebrow="Catálogo"
        title="Explorá nuestros productos"
        intro={<p>{ctx.products.length} productos con sus códigos de referencia, tomados del catálogo oficial 2024. Buscá por nombre, color o código y filtrá por marca, categoría, línea o tipo.</p>}
      >
        {catalogs[0] && (
          <a href={catalogs[0].url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-7">Descargar el catálogo oficial (PDF) ↗</a>
        )}
      </PageHero>
      <section className="container-x py-12 md:py-16">
        <Suspense>
          <CatalogExplorer products={ctx.products} brands={ctx.brands} lines={ctx.lines} categories={ctx.categories} />
        </Suspense>
      </section>
    </>
  );
}
