import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductGallery from '@/components/catalog/ProductGallery';
import ProductCard from '@/components/ProductCard';
import ShareButton from '@/components/ShareButton';
import BrandLogo from '@/components/BrandLogo';
import JsonLd from '@/components/JsonLd';
import { getCatalogContext, getProduct, getProducts, getSettings } from '@/lib/data';
import { abs, mailLink, waLink } from '@/lib/site';

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/productos/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return {};
  const ctx = await getCatalogContext();
  const brand = ctx.brands.find((b) => b.slug === p.brandSlug);
  return {
    title: `${p.name} · ${brand?.name ?? ''}`.trim(),
    description: p.description.slice(0, 158),
    alternates: { canonical: `/productos/${p.slug}` },
    openGraph: { images: p.images[0] ? [abs(p.images[0])] : undefined },
  };
}

export default async function ProductPage({ params }: PageProps<'/productos/[slug]'>) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const [ctx, settings] = await Promise.all([getCatalogContext(), getSettings()]);
  const brand = ctx.brands.find((b) => b.slug === product.brandSlug)!;
  const line = ctx.lines.find((l) => l.slug === product.lineSlug);
  const category = ctx.categories.find((c) => c.slug === product.categorySlug);
  const lineName = Object.fromEntries(ctx.lines.map((l) => [l.slug, l.name]));
  const related = ctx.products
    .filter((p) => p.slug !== product.slug)
    .map((p) => ({ p, score: (p.lineSlug === product.lineSlug ? 2 : 0) + (p.categorySlug === product.categorySlug ? 2 : 0) + (p.brandSlug === product.brandSlug ? 1 : 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((x) => x.p);

  const ref = product.variants[0]?.code;
  const msg = `Hola, quisiera consultar por el producto ${brand.name} "${product.name}"${ref ? ` (ref. ${product.variants.map((v) => v.code).join(', ')})` : ''}.`;
  const wa = settings.whatsapp || brand.whatsapp;
  const c = brand.colors;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.description,
          image: product.images.map(abs),
          sku: ref,
          mpn: ref,
          category: category?.name,
          brand: { '@type': 'Brand', name: brand.name },
          manufacturer: { '@type': 'Organization', name: 'Merheje' },
          material: product.materials,
          url: abs(`/productos/${product.slug}`),
        }}
      />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: abs('/') },
        { '@type': 'ListItem', position: 2, name: 'Productos', item: abs('/productos') },
        { '@type': 'ListItem', position: 3, name: brand.name, item: abs(`/marcas/${brand.slug}`) },
        { '@type': 'ListItem', position: 4, name: product.name, item: abs(`/productos/${product.slug}`) },
      ] }} />

      <div className="container-x pt-6">
        <nav aria-label="Ruta de navegación" className="text-xs text-muted">
          <Link href="/" className="hover:underline">Inicio</Link> / <Link href="/productos" className="hover:underline">Productos</Link> / <Link href={`/marcas/${brand.slug}`} className="hover:underline">{brand.name}</Link> / <span aria-current="page">{product.name}</span>
        </nav>
      </div>

      <section className="container-x grid gap-10 py-8 md:py-12 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} alt={`${product.name} · ${brand.name}`} />
        <div>
          <Link href={`/marcas/${brand.slug}`} aria-label={`Ver la marca ${brand.name}`}><BrandLogo brand={brand} className={brand.slug === 'curvex' ? 'h-14' : 'h-8'} /></Link>
          <div className="mt-5 flex flex-wrap gap-2">
            {line && <Link href={`/productos?linea=${line.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold"><span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: line.color }} />{line.name}</Link>}
            {category && <Link href={`/productos?categoria=${category.slug}`} className="rounded-full border border-line px-3 py-1 text-xs font-semibold">{category.name}</Link>}
            {product.isNew && <span className="rounded-full bg-magenta px-3 py-1 text-xs font-semibold text-white">Lanzamiento</span>}
            {product.isBestSeller && <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">Más vendido</span>}
          </div>
          <h1 className="font-display mt-4 text-4xl font-medium leading-[1.05] md:text-5xl">{product.name}</h1>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{product.description}</p>

          {product.variants.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Colores, presentaciones y códigos oficiales ({product.variants.length})</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {product.variants.map((v) => (
                  <li key={v.code + v.label} className="flex items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm">
                    {v.color && <span aria-hidden className="h-4 w-4 shrink-0 rounded-full border border-black/10" style={{ background: v.color === '#BBBBBB' ? 'conic-gradient(#EE7FB3,#8E6BBE,#4FB6E3,#3DBE9A,#F5D33B,#EE7FB3)' : v.color }} />}
                    <span className="flex-1">{v.label}</span>
                    <span className="font-mono text-xs text-muted">Cód. {v.code}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            {wa ? (
              <>
                <a href={waLink(wa, msg)} target="_blank" rel="noopener noreferrer" className="btn text-white" style={{ background: '#1FAF5A' }}>Consultar por WhatsApp</a>
                <a href={mailLink(settings.salesEmail, `Consulta: ${product.name}${ref ? ` (cód. ${ref})` : ''}`, msg)} className="btn btn-ghost">Consultar por email</a>
              </>
            ) : (
              <a href={mailLink(brand.email || settings.salesEmail, `Consulta: ${product.name}${ref ? ` (ref. ${ref})` : ''}`, msg)} className="btn text-white" style={{ background: c.primary }}>Consultar por email</a>
            )}
            <ShareButton title={`${product.name} · ${brand.name}`} text={product.description} />
          </div>
          {!wa && <p className="mt-3 text-xs text-muted">La consulta por WhatsApp se habilitará cuando la empresa confirme su número comercial.</p>}

          <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
            {product.features.length > 0 && (
              <div className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]">
                <dt className="font-semibold">Características</dt>
                <dd><ul className="list-disc space-y-1 pl-4 text-muted">{product.features.map((f) => <li key={f}>{f}</li>)}</ul></dd>
              </div>
            )}
            {product.materials && <div className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]"><dt className="font-semibold">Materiales</dt><dd className="text-muted">{product.materials}</dd></div>}
            {product.packaging && <div className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]"><dt className="font-semibold">Presentación</dt><dd className="text-muted">{product.packaging}</dd></div>}
            <div className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]"><dt className="font-semibold">Tipo</dt><dd className="text-muted">{product.type}</dd></div>
            <div className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]"><dt className="font-semibold">Disponibilidad</dt><dd className="text-muted">{product.market}</dd></div>
            <div className="grid gap-2 py-4 sm:grid-cols-[160px_1fr]"><dt className="font-semibold">Fuente</dt><dd className="text-muted">{product.source}</dd></div>
          </dl>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-16">
          <div className="container-x">
            <h2 className="font-display text-3xl font-medium">Productos relacionados</h2>
            <div className="mt-8 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.slug} product={p} brand={ctx.brands.find((b) => b.slug === p.brandSlug)} lineName={lineName[p.lineSlug]} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
