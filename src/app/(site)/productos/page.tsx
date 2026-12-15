import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHero from '@/components/PageHero';
import CatalogExplorer from '@/components/catalog/CatalogExplorer';
import { getCatalogContext, getCatalogs } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Productos: catálogo completo',
  description: 'Catálogo digital de Merheje Argentina: alicates para cutículas, alicates profesionales, pinzas depilatorias, cortaúñas, tijeras, pulidores y conjuntos de Merheje, Unhex y Curvex. Buscá y filtrá por marca, categoría y línea.',
  alternates: { canonical: '/productos' },
};

export default async function Productos() {
  const [ctx, catalogs] = await Promise.all([getCatalogContext(), getCatalogs()]);
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Productos', href: '/productos' }]}
        eyebrow="Catálogo digital"
        title="Catálogo de productos Merheje, Unhex y Curvex"
        intro={<p>{ctx.products.length} productos con sus códigos de referencia, tomados del catálogo Merheje 2024-25. Buscá por nombre, color o código y filtrá por marca, categoría, línea o tipo.</p>}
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
