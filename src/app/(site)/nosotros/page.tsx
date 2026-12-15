import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Timeline from '@/components/Timeline';
import SectionHeading from '@/components/SectionHeading';
import BrandLogo from '@/components/BrandLogo';
import { Rise } from '@/components/Reveal';
import { getBrands, getMilestones, getSettings } from '@/lib/data';
import { stores } from '@/data/stores';

export const metadata: Metadata = {
  title: 'Nosotros: más de 75 años de trayectoria',
  description: 'Merheje fabrica accesorios para manicura y cuidado personal desde 1950. Conocé su historia, su calidad y la presencia de Merheje, Unhex y Curvex en Argentina.',
  alternates: { canonical: '/nosotros' },
};

export default async function Nosotros() {
  const [milestones, settings, brands] = await Promise.all([getMilestones(), getSettings(), getBrands()]);
  const items = [...milestones].sort((a, b) => a.sort - b.sort);
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Nosotros', href: '/nosotros' }]}
        eyebrow="Desde 1950 · Más de 75 años de trayectoria"
        title="Creamos, innovamos y fabricamos accesorios para el cuidado personal."
        intro={<p>Desde 1950, Merheje invierte en tecnología, tendencias de moda, colores, formas y diferentes temas para dotar a sus productos de funcionalidad, ergonomía, modernidad, higiene y seguridad.</p>}
      />

      <section className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[30px] bg-lilac">
          <Image src="/lifestyle/fabrica.webp" alt="Producción de alicates Merheje" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="prose-merheje">
          <h2 className="font-display text-3xl md:text-4xl">Quiénes somos</h2>
          <p>Merheje nació en 1950 con la producción artesanal de pinzas depiladoras. Hoy es, según su presentación institucional, el mayor fabricante de pinzas de Brasil, con una capacidad de 4,2 pinzas por segundo y 6 millones de unidades por mes.</p>
          <p>Su portafolio reúne productos para hombres y mujeres, bebés, adolescentes y adultos: alicates, cortaúñas, pinzas, tijeras, limas, pulidores y accesorios para los ojos, organizados en las marcas Merheje, Unhex y Curvex.</p>
          <p>La misión de la empresa se resume en tres palabras: <strong>innovar, innovar, innovar</strong>.</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="hitos">
        <div className="container-x">
          <SectionHeading eyebrow="Historia internacional" title={<span id="hitos">De la casa de la familia Merheje a América Latina.</span>} intro="Los hitos provienen de la presentación institucional de la empresa. Cada uno indica su fuente." />
          <Timeline items={items} />
        </div>
      </section>

      <section className="container-x py-16 md:py-24" aria-labelledby="argentina-t">
        <div className="grid gap-10 rounded-[30px] bg-plum p-8 text-white md:p-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-white/60">Presencia en Argentina</p>
            <h2 id="argentina-t" className="font-display mt-4 text-3xl leading-tight md:text-5xl">Merheje en Argentina.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/80">
              La atención de Merheje Argentina está a cargo de {settings.argentina.company}, con sede en la Ciudad Autónoma de Buenos Aires. El sitio oficial argentino publica {stores.length} puntos de venta donde encontrar productos Merheje, Unhex y Curvex.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/donde-comprar" className="btn btn-light">Ver puntos de venta</Link>
              <Link href="/distribuidores#solicitud" className="btn btn-ghost">Consultas comerciales</Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[22px] bg-white/15 text-sm">
            <div className="bg-plum p-6"><dt className="text-white/60">Empresa</dt><dd className="mt-1 font-semibold">{settings.argentina.company}</dd></div>
            <div className="bg-plum p-6"><dt className="text-white/60">Ubicación</dt><dd className="mt-1 font-semibold">{settings.argentina.city}</dd></div>
            <div className="bg-plum p-6"><dt className="text-white/60">WhatsApp</dt><dd className="mt-1 font-semibold">{settings.argentina.whatsapp}</dd></div>
            <div className="bg-plum p-6"><dt className="text-white/60">Puntos de venta</dt><dd className="mt-1 font-semibold">{stores.length} publicados</dd></div>
          </dl>
        </div>
      </section>

      <section id="calidad" className="container-x scroll-mt-24 pb-16 md:pb-24" aria-labelledby="calidad-t">
        <SectionHeading eyebrow="Calidad e innovación" title={<span id="calidad-t">Calidad en los detalles.</span>} intro="Así se refleja la misión de Merheje en sus productos:" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['Precisión verificada', 'Los alicates se inspeccionan uno a uno, con control dimensional y visual y verificación a través de microscopio. Se afilan dos veces: en el interior y en el exterior de la hoja.'],
            ['Higiene y seguridad', 'Los productos indican su temperatura máxima de esterilización (125 °C o 170 °C según el modelo). La línea Baby & Kids está pensada para la seguridad de los más pequeños.'],
            ['Diseño y ergonomía', 'Mango recubierto de goma en Touch Super, ergonomía Ergo Max en Unhex X-70 y resorte interior con mango texturizado en Unhex X-10.'],
          ].map(([t, d], k) => (
            <Rise key={t} delay={k * 0.08}>
              <div className="h-full rounded-[22px] border border-line bg-white p-8">
                <span className="font-display text-sm text-magenta">0{k + 1}</span>
                <h3 className="font-display mt-6 text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Rise>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Portafolio" title="Nuestras marcas" />
          <ul className="grid gap-4 sm:grid-cols-3">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/marcas/${b.slug}`} className="flex h-36 flex-col items-center justify-center gap-3 rounded-[22px] border border-line transition-colors hover:border-plum" style={{ background: b.colors.soft }}>
                  <BrandLogo brand={b} className={b.slug === 'curvex' ? 'h-14' : 'h-8'} />
                  <span className="text-xs text-muted">{b.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
