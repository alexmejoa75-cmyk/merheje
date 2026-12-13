import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Timeline from '@/components/Timeline';
import SectionHeading from '@/components/SectionHeading';
import BrandLogo from '@/components/BrandLogo';
import { Rise } from '@/components/Reveal';
import { getBrands, getMilestones, getSettings } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Nosotros: historia, calidad e innovación',
  description: 'Más de siete décadas fabricando accesorios para el cuidado personal. Conocé la historia de Merheje, sus marcas Unhex, Curvex y Flow, y su compromiso con la calidad.',
  alternates: { canonical: '/nosotros' },
};

export default async function Nosotros() {
  const [milestones, settings, brands] = await Promise.all([getMilestones(), getSettings(), getBrands()]);
  const items = [...milestones].sort((a, b) => a.sort - b.sort);
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Nosotros', href: '/nosotros' }]}
        eyebrow={`${settings.yearsClaim} de trayectoria`}
        title="Creamos, innovamos y fabricamos accesorios para el cuidado personal."
        intro={<p>Durante {settings.yearsClaim}, Merheje invirtió en tecnología, tendencias de moda, colores, formas y diferentes temas para dotar a sus productos de funcionalidad, ergonomía, modernidad, higiene y seguridad.</p>}
      />

      <section className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[30px] bg-[#F6D7E6]">
          <Image src="/campaign/super-full.webp" alt="Campaña de la línea Merheje Super" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="prose-merheje">
          <h2 className="font-display text-3xl font-medium md:text-4xl">Quiénes somos</h2>
          <p><strong>{settings.legalName}</strong> es una empresa brasileña con sede en Barueri, São Paulo. Según su catálogo oficial, Merheje es el mayor fabricante de pinzas de Brasil.</p>
          <p>Su portafolio está compuesto por productos para hombres y mujeres, bebés, adolescentes y adultos: alicates, cortaúñas, pinzas, tijeras, limas, accesorios para los ojos y medias de compresión, organizados en cuatro marcas.</p>
          <p>La línea Merheje Super, que innova desde 1992, fue pionera en la fabricación de alicates con mango de plástico, y la tradición Unhex se remonta a 1950.</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="hitos">
        <div className="container-x">
          <SectionHeading eyebrow="Línea de tiempo" title={<span id="hitos">Hitos verificados de nuestra historia.</span>} intro="Solo incluimos hechos que figuran en fuentes oficiales de la empresa. Cada hito indica su fuente." />
          <Timeline items={items} />
        </div>
      </section>

      <section id="calidad" className="container-x scroll-mt-24 py-16 md:py-24" aria-labelledby="calidad-t">
        <SectionHeading eyebrow="Calidad e innovación" title={<span id="calidad-t">Innovar, innovar, innovar.</span>} intro="Esa es la misión que Merheje presenta en su catálogo. Así se refleja en los productos:" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ['Precisión verificada', 'En la línea Super, la inspección del afilado se realiza uno por uno mediante microscopio. Las puntas son de acero inoxidable y vienen afiladas de fábrica.'],
            ['Higiene y seguridad', 'Los productos indican su temperatura máxima de esterilización (125 °C o 170 °C según el modelo). La línea Baby & Kids está pensada para la seguridad de los más pequeños.'],
            ['Diseño y ergonomía', 'Mango recubierto de goma en Touch Super, diseño Ergo Max en Unhex X·70, materiales X·Poly en X·120 Premium y resorte X·Spring en X·10.'],
          ].map(([t, d], k) => (
            <Rise key={t} delay={k * 0.08}>
              <div className="h-full rounded-[22px] bg-plum p-8 text-white">
                <span className="font-display text-sm text-white/50">0{k + 1}</span>
                <h3 className="font-display mt-6 text-2xl font-medium">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{d}</p>
              </div>
            </Rise>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Portafolio" title="Nuestras marcas" />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/marcas/${b.slug}`} className="flex h-32 flex-col items-center justify-center gap-3 rounded-[22px] border border-line transition-colors hover:border-plum" style={{ background: b.colors.soft }}>
                  <BrandLogo brand={b} className="h-8" />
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
