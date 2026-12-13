import Image from 'next/image';
import Link from 'next/link';
import HeroCampaign, { type HeroSlide } from '@/components/home/HeroCampaign';
import BrandCard from '@/components/BrandCard';
import FeaturedTabs from '@/components/FeaturedTabs';
import SectionHeading from '@/components/SectionHeading';
import { Reveal, Rise } from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { getCatalogContext, getNews, getSettings } from '@/lib/data';
import { SITE_URL, abs, formatDate } from '@/lib/site';

const SLIDES: HeroSlide[] = [
  { line: 'Merheje Pro', tagline: 'Calidad en los detalles', color: '#F3D3C3', model: '/campaign/pro-model.webp', products: '/campaign/pro-products.webp', href: '/marcas/merheje#pro' },
  { line: 'Merheje Super', tagline: 'Innovando desde 1992', color: '#F6D7E6', model: '/campaign/super-model.webp', products: '/campaign/super-products.webp', href: '/marcas/merheje#super' },
  { line: 'Merheje Touch Super', tagline: 'Diseño + comodidad', color: '#9ADFD9', model: '/campaign/touch-model.webp', products: '/campaign/touch-products.webp', href: '/marcas/merheje#touch-super' },
  { line: 'Merheje Basic', tagline: 'El mejor costo-beneficio', color: '#FBD9A8', model: '/campaign/basic-model.webp', products: '/campaign/basic-products.webp', href: '/marcas/merheje#basic' },
  { line: 'Merheje Teens Super', tagline: 'Brille con estilo', color: '#9EDCEA', model: '/campaign/teens-model.webp', products: '/campaign/teens-products.webp', href: '/marcas/merheje#teens-super' },
];

export default async function Home() {
  const [{ brands, lines, products }, news, settings] = await Promise.all([getCatalogContext(), getNews(), getSettings()]);
  const featured = products.filter((p) => p.isFeatured || p.isBestSeller);
  const merhejeLines = lines.filter((l) => l.brandSlug === 'merheje');

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Merheje',
          legalName: settings.legalName,
          url: SITE_URL,
          logo: abs('/brand/merheje.svg'),
          email: settings.email,
          telephone: settings.phone,
          address: { '@type': 'PostalAddress', streetAddress: 'Al. Caiapós, 278', addressLocality: 'Barueri', addressRegion: 'SP', addressCountry: 'BR' },
          sameAs: [...Object.values(settings.socials), ...Object.values(settings.argentina.socials), settings.argentina.website].filter(Boolean),
          brand: brands.map((b) => ({ '@type': 'Brand', name: b.name, url: abs(`/marcas/${b.slug}`) })),
        }}
      />

      <HeroCampaign slides={SLIDES} years={settings.yearsClaim} />

      {/* Marcas */}
      <section className="container-x py-16 md:py-24" aria-labelledby="marcas-title">
        <SectionHeading
          eyebrow="Nuestras marcas"
          title={<span id="marcas-title">Cuatro marcas, una misma exigencia.</span>}
          intro="Cada marca conserva sus colores y su personalidad. Todas comparten la fabricación y el cuidado por el detalle de Merheje."
          action={<Link href="/marcas" className="btn btn-ghost shrink-0">Ver todas las marcas</Link>}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((b, k) => (
            <Rise key={b.slug} delay={k * 0.08}>
              <BrandCard brand={b} productCount={products.filter((p) => p.brandSlug === b.slug).length} />
            </Rise>
          ))}
        </div>
      </section>

      {/* Líneas Merheje */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="lineas-title">
        <div className="container-x">
          <SectionHeading eyebrow="Líneas Merheje" title={<span id="lineas-title">Una línea para cada estilo.</span>} intro="Del uso diario al profesional: Super, Basic, Touch Super, Pro y Teens Super." />
        </div>
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" style={{ paddingInline: 'max(1.1rem, calc((100vw - 1320px) / 2 + 2.5rem))', scrollPaddingInline: 'max(1.1rem, calc((100vw - 1320px) / 2 + 2.5rem))' }}>
          {merhejeLines.map((l) => (
            <Link key={l.slug} href={`/marcas/merheje#${l.slug}`} className="group relative w-[78vw] shrink-0 snap-start overflow-hidden rounded-[26px] sm:w-[360px]" style={{ background: l.color }}>
              <div className="relative aspect-[4/3]">
                {l.image && <Image src={l.image} alt={`Productos ${l.name}`} fill sizes="360px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />}
              </div>
              <div className="bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: l.color }}>{l.tagline}</p>
                <p className="mt-1 font-display text-xl font-medium">{l.name}</p>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{l.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers / destacados */}
      <section className="container-x py-16 md:py-24" aria-labelledby="destacados-title">
        <SectionHeading
          eyebrow="Best Sellers y destacados"
          title={<span id="destacados-title">Los productos que nos representan.</span>}
          intro={<>Los marcados como <strong>Más vendido</strong> integran la selección oficial «Merheje Unhex: los más vendidos» del catálogo 2024. El resto es una selección de productos destacados de cada marca.</>}
          action={<Link href="/best-sellers" className="btn btn-ghost shrink-0">Ver la selección completa</Link>}
        />
        <FeaturedTabs products={featured} brands={brands} lines={lines} />
      </section>

      {/* Historia */}
      <section className="relative overflow-hidden bg-plum text-white" aria-labelledby="historia-title">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-white/60">Nuestra historia</p>
            <h2 id="historia-title" className="font-display mt-4 text-4xl font-medium leading-[1.05] md:text-6xl">{settings.yearsClaim} creando accesorios para el cuidado personal.</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-white/75">
              Desde la tradición de Unhex, presente desde 1950, hasta la línea Super, pionera en alicates con mango de plástico en 1992. Una trayectoria construida invirtiendo en tecnología, diseño y funcionalidad.
            </p>
            <Link href="/nosotros" className="btn btn-light mt-8">Conocé nuestra historia</Link>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[26px] bg-white/15">
            {[
              ['1950', 'Tradición Unhex'],
              ['1992', 'Primer alicate con mango plástico de Brasil'],
              ['4', 'Marcas en el portafolio'],
              [String(products.length), 'Productos en el catálogo oficial 2024'],
            ].map(([n, t]) => (
              <Reveal key={t} className="bg-plum p-7 md:p-9">
                <dt className="sr-only">{t}</dt>
                <dd>
                  <span className="font-display block text-5xl font-medium md:text-6xl">{n}</span>
                  <span className="mt-2 block text-sm text-white/70">{t}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Calidad */}
      <section className="container-x py-16 md:py-24" aria-labelledby="calidad-title">
        <SectionHeading eyebrow="Calidad e innovación" title={<span id="calidad-title">Innovar, innovar, innovar.</span>} intro="La misión de Merheje, tal como la presenta su catálogo oficial. Así se traduce en cada producto." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Inspección con microscopio', 'En la línea Super, el afilado se inspecciona uno por uno mediante microscopio.'],
            ['Acero inoxidable', 'Puntas y cuerpos de acero inoxidable, con afilado de fábrica.'],
            ['Esterilizables', 'Productos esterilizables hasta 125 °C o 170 °C, según el modelo.'],
            ['Ergonomía', 'Mangos de goma (Touch Super), cabos anatómicos y diseños Ergo Max (Unhex X·70).'],
          ].map(([t, d], k) => (
            <Rise key={t} delay={k * 0.07}>
              <div className="h-full rounded-[22px] border border-line bg-white p-7">
                <span className="font-display text-sm text-magenta">0{k + 1}</span>
                <h3 className="font-display mt-6 text-xl font-medium">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Rise>
          ))}
        </div>
        <div className="mt-8"><Link href="/nosotros#calidad" className="text-sm font-semibold text-plum underline underline-offset-4">Más sobre calidad e innovación →</Link></div>
      </section>

      {/* Novedades */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="novedades-title">
        <div className="container-x">
          <SectionHeading eyebrow="Novedades" title={<span id="novedades-title">Lanzamientos y noticias.</span>} action={<Link href="/novedades" className="btn btn-ghost shrink-0">Todas las novedades</Link>} />
          <div className="grid gap-6 md:grid-cols-3">
            {news.slice(0, 3).map((n) => (
              <article key={n.slug} className="group relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-line bg-cream">
                  <Image src={n.image} alt="" fill sizes="(min-width:768px) 30vw, 90vw" className="object-contain p-6 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">{formatDate(n.date)}</p>
                <h3 className="font-display mt-2 text-xl font-medium leading-snug">
                  <Link href={`/novedades/${n.slug}`} className="after:absolute after:inset-0">{n.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-muted">{n.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA distribuidores */}
      <section className="container-x pt-16 md:pt-24">
        <div className="grid overflow-hidden rounded-[30px] bg-ink text-white md:grid-cols-2">
          <div className="p-8 md:p-14">
            <p className="eyebrow text-white/50">Farmacias · perfumerías · supermercados · distribuidores</p>
            <h2 className="font-display mt-4 text-3xl font-medium leading-tight md:text-5xl">¿Querés comercializar nuestras marcas?</h2>
            <p className="mt-4 max-w-md text-white/70">Dejanos tus datos y el equipo comercial te contactará con información de catálogo y canales de distribución.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/distribuidores#solicitud" className="btn btn-light">Solicitar información mayorista</Link>
              <Link href="/donde-comprar" className="btn btn-ghost">Dónde comprar</Link>
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <Image src="/products/unhex-cortaunas-exhibidores.webp" alt="Exhibidores Unhex para punto de venta" fill sizes="50vw" className="object-contain bg-white p-8" />
          </div>
        </div>
      </section>
    </>
  );
}
