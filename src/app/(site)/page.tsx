import Image from 'next/image';
import Link from 'next/link';
import HeroCampaign, { type HeroSlide } from '@/components/home/HeroCampaign';
import BrandCard from '@/components/BrandCard';
import FeaturedTabs from '@/components/FeaturedTabs';
import SectionHeading from '@/components/SectionHeading';
import ProductCard from '@/components/ProductCard';
import { Reveal, Rise } from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { getCatalogContext, getNews, getSettings } from '@/lib/data';
import { SITE_URL, abs, formatDate } from '@/lib/site';

const SLIDES: HeroSlide[] = [
  { line: 'Merheje Pro', tagline: 'Calidad en los detalles', color: '#F3D3C3', model: '/campaign/pro-model.webp', products: '/campaign/pro-products.webp', href: '/productos?linea=pro' },
  { line: 'Merheje Super', tagline: 'El mejor costo-beneficio', color: '#F6D7E6', model: '/campaign/super-model.webp', products: '/campaign/super-products.webp', href: '/productos?linea=super' },
  { line: 'Merheje Touch Super', tagline: 'Diseño + comodidad', color: '#9ADFD9', model: '/campaign/touch-model.webp', products: '/campaign/touch-products.webp', href: '/productos?linea=touch-super' },
  { line: 'Merheje Basic', tagline: 'El mejor costo-beneficio', color: '#FBD9A8', model: '/campaign/basic-model.webp', products: '/campaign/basic-products.webp', href: '/productos?linea=basic' },
  { line: 'Merheje Teens Super', tagline: 'Brillá con estilo', color: '#9EDCEA', model: '/campaign/teens-model.webp', products: '/campaign/teens-products.webp', href: '/productos?linea=teens-super' },
];

const QUALITY = [
  ['Calidad microscópica', 'Los alicates se inspeccionan uno a uno, y todos los pasos de fabricación tienen control dimensional y visual, con verificación a través de microscopio.'],
  ['Afilado 2 veces', 'Afilado en el interior y en el exterior de la hoja.'],
  ['Perfecto X', 'El encuentro perfecto entre las puntas permite un corte más preciso.'],
  ['Aceros más fuertes', 'Permiten un afilado más duradero.'],
];

export default async function Home() {
  const [{ brands, lines, products }, news, settings] = await Promise.all([getCatalogContext(), getNews(), getSettings()]);
  const featured = products.filter((p) => p.isFeatured || p.isBestSeller);
  const launches = products.filter((p) => p.isNew);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Merheje Argentina',
          legalName: settings.legalName,
          url: SITE_URL,
          logo: abs('/brand/merheje.svg'),
          email: settings.email,
          telephone: settings.phone,
          foundingDate: '1950',
          address: { '@type': 'PostalAddress', addressLocality: 'Ciudad Autónoma de Buenos Aires', addressCountry: 'AR' },
          sameAs: [...Object.values(settings.socials), settings.argentina.website].filter(Boolean),
          brand: brands.map((b) => ({ '@type': 'Brand', name: b.name, url: abs(`/marcas/${b.slug}`) })),
        }}
      />

      <HeroCampaign slides={SLIDES} years={settings.yearsClaim} />

      {/* 75 años: material oficial (sello del panel institucional, sin modificar) */}
      <section className="relative overflow-hidden bg-white" aria-labelledby="aniversario-title">
        <div className="container-x grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <Reveal>
            <div className="mx-auto w-full max-w-[520px]">
              <Image src="/brand/75-anos.webp" alt="Sello oficial Merheje 75 años" width={1400} height={866} sizes="(min-width:1024px) 520px, 85vw" className="h-auto w-full" priority={false} />
            </div>
          </Reveal>
          <div>
            <p className="eyebrow text-magenta">Desde 1950</p>
            <h2 id="aniversario-title" className="font-display mt-4 text-4xl leading-[1.05] text-plum md:text-6xl">Más de 75 años de trayectoria.</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Innovación, calidad y cuidado personal desde 1950. Lo que empezó como una producción artesanal de pinzas en la casa de la familia Merheje hoy es un portafolio de marcas presente en casi todos los países de América Latina.
            </p>
            <div className="mt-8 h-px w-full max-w-lg bg-[repeating-linear-gradient(90deg,#da1884_0_3px,transparent_3px_8px)] opacity-70" aria-hidden />
            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
              {brands.map((b) => (
                <Link key={b.slug} href={`/marcas/${b.slug}`} aria-label={`Marca ${b.name}`} className="transition-opacity hover:opacity-70">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.logo ?? ''} alt={b.name} className={b.slug === 'curvex' ? 'h-12 w-auto' : 'h-7 w-auto'} />
                </Link>
              ))}
            </div>
            <Link href="/nosotros" className="btn btn-primary mt-10">Conocé nuestra historia</Link>
          </div>
        </div>
      </section>

      {/* Marcas */}
      <section className="container-x py-16 md:py-24" aria-labelledby="marcas-title">
        <SectionHeading
          eyebrow="Nuestras marcas"
          title={<span id="marcas-title">Merheje, Unhex y Curvex.</span>}
          intro="Cada marca conserva sus colores y su personalidad. Todas comparten la fabricación y el cuidado por el detalle de Merheje."
          action={<Link href="/marcas" className="btn btn-ghost shrink-0">Ver todas las marcas</Link>}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((b, k) => (
            <Rise key={b.slug} delay={k * 0.08}>
              <BrandCard brand={b} productCount={products.filter((p) => p.brandSlug === b.slug).length} />
            </Rise>
          ))}
        </div>
      </section>

      {/* Acceso a líneas */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="lineas-title">
        <div className="container-x">
          <SectionHeading eyebrow="Líneas" title={<span id="lineas-title">Una línea para cada estilo.</span>} intro="Del uso diario al profesional, para toda la familia. Elegí una línea y mirá todos sus productos." action={<Link href="/productos" className="btn btn-ghost shrink-0">Ver el catálogo completo</Link>} />
        </div>
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" style={{ paddingInline: 'max(1.1rem, calc((100vw - 1320px) / 2 + 2.5rem))', scrollPaddingInline: 'max(1.1rem, calc((100vw - 1320px) / 2 + 2.5rem))' }}>
          {lines.map((l) => (
            <Link key={l.slug} href={`/productos?linea=${l.slug}`} className="group relative w-[74vw] shrink-0 snap-start overflow-hidden rounded-[26px] border border-line bg-white sm:w-[300px]">
              <div className="relative aspect-[4/3] bg-cream">
                {l.image && <Image src={l.image} alt={`${l.name}`} fill sizes="300px" className={`${l.image.startsWith('/lifestyle') ? 'object-cover' : 'object-contain p-4'} transition-transform duration-700 ease-out-expo group-hover:scale-105`} />}
                <span className="absolute inset-x-0 bottom-0 h-1.5" style={{ background: l.color }} />
              </div>
              <div className="p-5">
                <div className="flex h-12 items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {l.logo ? <img src={l.logo} alt={l.name} className="max-h-12 w-auto max-w-[200px] object-contain" /> : <p className="font-display text-xl">{l.name}</p>}
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-plum">{l.tagline}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{l.description}</p>
                <p className="mt-3 text-xs text-muted">{products.filter((p) => p.lineSlug === l.slug).length} productos</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="container-x py-16 md:py-24" aria-labelledby="destacados-title">
        <SectionHeading
          eyebrow="Productos destacados"
          title={<span id="destacados-title">Los productos que nos representan.</span>}
          intro={<>Los marcados como <strong>Más vendido</strong> integran la selección «Merheje Unhex: los más vendidos» del catálogo 2024-25.</>}
          action={<Link href="/best-sellers" className="btn btn-ghost shrink-0">Ver Best Sellers</Link>}
        />
        <FeaturedTabs products={featured} brands={brands} lines={lines} />
      </section>

      {/* Lanzamientos confirmados del catálogo vigente */}
      {launches.length > 0 && (
        <section className="bg-lilac py-16 md:py-24" aria-labelledby="lanzamientos-title">
          <div className="container-x">
            <SectionHeading eyebrow="Novedades" title={<span id="lanzamientos-title">Lanzamientos del catálogo 2024-25.</span>} action={<Link href="/productos?novedades=1" className="btn btn-ghost shrink-0">Ver todos los lanzamientos</Link>} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {launches.slice(0, 5).map((p) => {
                const brand = brands.find((b) => b.slug === p.brandSlug)!;
                const line = lines.find((l) => l.slug === p.lineSlug);
                return <ProductCard key={p.slug} product={p} brand={brand} lineName={line?.name} />;
              })}
            </div>
          </div>
        </section>
      )}

      {/* Historia */}
      <section className="relative overflow-hidden bg-plum text-white" aria-labelledby="historia-title">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-white/60">Quiénes somos</p>
            <h2 id="historia-title" className="font-display mt-4 text-4xl leading-[1.05] md:text-6xl">Innovar, innovar, innovar.</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-white/80">
              Merheje crea, innova y fabrica accesorios para el cuidado personal desde 1950. Invierte en tecnología, tendencias, colores y formas para que cada producto sea funcional, ergonómico, moderno, higiénico y seguro.
            </p>
            <Link href="/nosotros" className="btn btn-light mt-8">Conocé la empresa</Link>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[26px] bg-white/15">
            {[
              ['1950', 'Producción artesanal de pinzas'],
              ['1981', 'Primera fábrica planificada, en Diadema'],
              ['1993', 'Planta en Tamboré, Barueri'],
              [String(products.length), 'Productos en el catálogo digital'],
            ].map(([n, t]) => (
              <Reveal key={t} className="bg-plum p-7 md:p-9">
                <dt className="sr-only">{t}</dt>
                <dd>
                  <span className="font-display block text-5xl md:text-6xl">{n}</span>
                  <span className="mt-2 block text-sm text-white/75">{t}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Calidad */}
      <section className="container-x py-16 md:py-24" aria-labelledby="calidad-title">
        <SectionHeading eyebrow="Calidad" title={<span id="calidad-title">Calidad en cada detalle.</span>} intro="Así presenta Merheje el proceso de sus alicates para cutículas." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUALITY.map(([t, d], k) => (
            <Rise key={t} delay={k * 0.07}>
              <div className="h-full rounded-[22px] border border-line bg-white p-7">
                <span className="font-display text-sm text-magenta">0{k + 1}</span>
                <h3 className="font-display mt-6 text-xl">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Rise>
          ))}
        </div>
      </section>

      {/* Novedades */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="novedades-title">
        <div className="container-x">
          <SectionHeading eyebrow="Noticias" title={<span id="novedades-title">Novedades de la marca.</span>} action={<Link href="/novedades" className="btn btn-ghost shrink-0">Todas las novedades</Link>} />
          <div className="grid gap-6 md:grid-cols-3">
            {news.slice(0, 3).map((n) => (
              <article key={n.slug} className="group relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-line bg-cream">
                  <Image src={n.image} alt="" fill sizes="(min-width:768px) 30vw, 90vw" className={`${n.image.startsWith('/history') ? 'object-cover' : 'object-contain p-6'} transition-transform duration-700 group-hover:scale-105`} />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">{formatDate(n.date)}</p>
                <h3 className="font-display mt-2 text-xl leading-snug">
                  <Link href={`/novedades/${n.slug}`} className="after:absolute after:inset-0">{n.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-muted">{n.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultas comerciales */}
      <section className="container-x pt-16 md:pt-24">
        <div className="grid overflow-hidden rounded-[30px] bg-ink text-white md:grid-cols-2">
          <div className="p-8 md:p-14">
            <p className="eyebrow text-white/55">Distribuidores · mayoristas · farmacias · perfumerías · comercios · profesionales</p>
            <h2 className="font-display mt-4 text-3xl leading-tight md:text-5xl">Consultas comerciales en Argentina.</h2>
            <p className="mt-4 max-w-md text-white/75">Dejanos tus datos y el equipo de Merheje Argentina te responderá con información sobre productos y canales de compra.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/distribuidores#solicitud" className="btn btn-light">Hacer una consulta comercial</Link>
              <Link href="/donde-comprar" className="btn btn-ghost">Dónde comprar</Link>
            </div>
          </div>
          <div className="relative min-h-[260px] bg-white">
            <Image src="/products/unhex-cortaunas-cadena-2.webp" alt="Presentaciones de cortaúñas Unhex para punto de venta" fill sizes="(min-width:768px) 50vw, 100vw" className="object-contain p-8" />
          </div>
        </div>
      </section>
    </>
  );
}
