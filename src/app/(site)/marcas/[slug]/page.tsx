import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import BrandLogo from '@/components/BrandLogo';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import CatalogExplorer from '@/components/catalog/CatalogExplorer';
import SocialLinks from '@/components/SocialLinks';
import JsonLd from '@/components/JsonLd';
import { Reveal } from '@/components/Reveal';
import { getBrand, getBrands, getCatalogContext } from '@/lib/data';
import { abs } from '@/lib/site';

export async function generateStaticParams() {
  return (await getBrands()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<'/marcas/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const b = await getBrand(slug);
  if (!b) return {};
  return {
    title: `${b.name}: ${b.tagline.replace(/\.$/, '')}`,
    description: b.summary,
    alternates: { canonical: `/marcas/${b.slug}` },
    openGraph: { images: b.heroImage.startsWith('http') ? [b.heroImage] : [abs(b.heroImage)] },
  };
}

export default async function BrandPage({ params }: PageProps<'/marcas/[slug]'>) {
  const { slug } = await params;
  const brand = await getBrand(slug);
  if (!brand) notFound();
  const ctx = await getCatalogContext();
  const products = ctx.products.filter((p) => p.brandSlug === slug);
  const lines = ctx.lines.filter((l) => l.brandSlug === slug);
  const best = products.filter((p) => p.isBestSeller);
  const highlight = best.length ? best : products.filter((p) => p.isFeatured);
  const lineName = Object.fromEntries(ctx.lines.map((l) => [l.slug, l.name]));
  const c = brand.colors;

  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Brand', name: brand.name, description: brand.summary, url: abs(`/marcas/${brand.slug}`), logo: brand.logo ? abs(brand.logo) : undefined, sameAs: [brand.website, ...Object.values(brand.socials)].filter(Boolean) }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: abs('/') }, { '@type': 'ListItem', position: 2, name: 'Nuestras marcas', item: abs('/marcas') }, { '@type': 'ListItem', position: 3, name: brand.name, item: abs(`/marcas/${brand.slug}`) }] }} />

      <section style={{ background: c.soft }}>
        <div className="container-x grid items-center gap-10 py-10 md:py-16 lg:grid-cols-2">
          <div>
            <nav aria-label="Ruta de navegación" className="text-xs text-muted">
              <Link href="/" className="hover:underline">Inicio</Link> / <Link href="/marcas" className="hover:underline">Nuestras marcas</Link> / <span aria-current="page">{brand.name}</span>
            </nav>
            <h1 className="mt-8">
              <span className="sr-only">{brand.name}</span>
              <BrandLogo brand={brand} className={brand.slug === 'curvex' ? 'h-20 md:h-24' : 'h-12 md:h-16'} />
            </h1>
            <p className="font-display mt-6 text-3xl font-medium leading-tight md:text-5xl" style={{ color: c.ink }}>{brand.tagline}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">{brand.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#catalogo" className="btn text-white" style={{ background: c.primary }}>Ver productos ({products.length})</a>
              <Link href="/distribuidores#solicitud" className="btn btn-ghost">Consulta comercial</Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[30px] bg-white">
            <Image src={brand.heroImage} alt={`${brand.name}: productos`} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <span className="absolute inset-x-0 bottom-0 h-2" style={{ background: `linear-gradient(90deg, ${c.primary}, ${c.accent})` }} />
          </div>
        </div>
      </section>

      <section className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="eyebrow" style={{ color: c.primary }}>Historia</p>
          <h2 className="font-display mt-3 text-3xl font-medium md:text-4xl">Sobre {brand.name}</h2>
          <div className="prose-merheje mt-5">{brand.story.map((s) => <p key={s.slice(0, 20)}>{s}</p>)}</div>
        </Reveal>
        <div className="rounded-[26px] border border-line bg-white p-7">
          <h3 className="font-display text-xl font-medium">Diferenciales</h3>
          <ul className="mt-4 space-y-3">
            {brand.differentiators.map((d) => (
              <li key={d} className="flex gap-3 text-sm"><span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: c.primary }} />{d}</li>
            ))}
          </ul>
          <h3 className="font-display mt-7 text-xl font-medium">Para quién</h3>
          <p className="mt-2 text-sm text-muted">{brand.audience}</p>
          {(Object.values(brand.socials).some(Boolean) || brand.website) && (
            <>
              <h3 className="font-display mt-7 text-xl font-medium">Seguinos</h3>
              <SocialLinks socials={brand.socials} owner={brand.name} className="mt-3" />
              {brand.website && <a href={brand.website} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">Sitio oficial de {brand.name} ↗</a>}
            </>
          )}
        </div>
      </section>

      {lines.length > 1 && (
        <section className="bg-white py-16 md:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="Líneas" title={`Las líneas de ${brand.name}`} />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lines.map((l) => (
                <article id={l.slug} key={l.slug} className="scroll-mt-28 overflow-hidden rounded-[22px] border border-line">
                  {l.image && (
                    <div className="relative aspect-[16/10] bg-cream">
                      <Image src={l.image} alt={`${l.name}`} fill sizes="(min-width:1024px) 30vw, 90vw" className={l.image.startsWith('/lifestyle') ? 'object-cover' : 'object-contain p-4'} />
                      <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: l.color }} />
                    </div>
                  )}
                  <div className="p-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {l.logo && <img src={l.logo} alt="" aria-hidden className="mb-3 h-11 w-auto max-w-[220px] object-contain" />}
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-plum">{l.tagline}</p>
                    <h3 className="font-display mt-1 text-xl">{l.name}</h3>
                    <p className="mt-2 text-sm text-muted">{l.description}</p>
                    <Link href={`/productos?linea=${l.slug}`} className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">Ver {products.filter((p) => p.lineSlug === l.slug).length} productos</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {highlight.length > 0 && (
        <section className="container-x py-16 md:py-24">
          <SectionHeading
            eyebrow={best.length ? 'Best Sellers' : 'Selección'}
            title={best.length ? `Los más vendidos de ${brand.name}` : 'Productos destacados'}
            intro={best.length ? 'Selección «Merheje Unhex: los más vendidos», tal como la presenta el catálogo 2024-25. No publicamos un ranking porque la empresa no lo informa.' : 'La empresa no publica datos de ventas para esta marca, por eso mostramos una selección de productos destacados.'}
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {highlight.slice(0, 8).map((p) => <ProductCard key={p.slug} product={p} brand={brand} lineName={lineName[p.lineSlug]} />)}
          </div>
        </section>
      )}

      <section id="catalogo" className="scroll-mt-20 bg-white py-16 md:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Catálogo" title={`Todos los productos ${brand.name}`} />
          <Suspense>
            <CatalogExplorer products={ctx.products} brands={ctx.brands} lines={ctx.lines} categories={ctx.categories} lockBrand={brand.slug} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
