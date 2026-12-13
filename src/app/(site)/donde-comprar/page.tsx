import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import StoreLocator from '@/components/StoreLocator';
import { stores } from '@/data/stores';
import { getSettings } from '@/lib/data';
import { waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Dónde comprar en Argentina',
  description: `Puntos de venta de productos Merheje en Argentina: ${stores.length} comercios en CABA, zona oeste, zona sur, zona norte, Neuquén y Entre Ríos.`,
  alternates: { canonical: '/donde-comprar' },
};

export default async function DondeComprar() {
  const s = await getSettings();
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Dónde comprar', href: '/donde-comprar' }]}
        eyebrow="Argentina"
        title="Dónde encontrarnos"
        intro={<p>{stores.length} puntos de venta en Argentina, según el listado publicado por Merheje Argentina. Filtrá por zona o localidad y abrí la dirección en el mapa. ¿No encontrás tu zona? Escribinos por WhatsApp.</p>}
      >
        <a href={waLink(s.argentina.whatsapp, 'Hola, quisiera saber dónde comprar productos Merheje en mi zona.')} target="_blank" rel="noopener noreferrer" className="btn mt-7 text-white" style={{ background: '#1FAF5A' }}>Consultar por WhatsApp</a>
      </PageHero>
      <section className="container-x py-12 md:py-16">
        <StoreLocator stores={stores} />
        <p className="mt-8 text-xs text-muted">Fuente: merheje.com.ar/donde-encontrarnos. La disponibilidad de cada producto puede variar según el comercio.</p>
      </section>
    </>
  );
}
