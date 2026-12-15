import Link from 'next/link';
import BrandLogo from './BrandLogo';
import SocialLinks from './SocialLinks';
import { waLink } from '@/lib/site';
import type { Brand, SiteSettings } from '@/data/types';

export default function Footer({ brands, settings }: { brands: Brand[]; settings: SiteSettings }) {
  return (
    <footer className="mt-24 bg-plum text-white/85">
      <div className="h-1 w-full bg-[linear-gradient(90deg,#da1884,#8986ca,#00b2a9)]" aria-hidden />
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <BrandLogo brand={{ name: 'Merheje', logo: '/brand/merheje.svg' }} white className="h-8" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            Innovación, calidad y cuidado personal desde 1950. Más de 75 años de trayectoria con Merheje, Unhex y Curvex.
          </p>
          <SocialLinks socials={settings.socials} owner="Merheje Argentina" className="mt-6 text-white" />
        </div>
        <nav aria-label="Marcas" className="md:col-span-2">
          <p className="eyebrow mb-4 text-white/55">Marcas</p>
          <ul className="space-y-2.5 text-sm">
            {brands.map((b) => (
              <li key={b.slug}><Link className="hover:text-white" href={`/marcas/${b.slug}`}>{b.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Sitio" className="md:col-span-3">
          <p className="eyebrow mb-4 text-white/55">Explorar</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm md:grid-cols-1">
            <li><Link className="hover:text-white" href="/productos">Catálogo digital</Link></li>
            <li><Link className="hover:text-white" href="/best-sellers">Best Sellers</Link></li>
            <li><Link className="hover:text-white" href="/novedades">Novedades</Link></li>
            <li><Link className="hover:text-white" href="/nosotros">Nosotros</Link></li>
            <li><Link className="hover:text-white" href="/donde-comprar">Dónde comprar</Link></li>
            <li><Link className="hover:text-white" href="/distribuidores">Consultas comerciales</Link></li>
            <li><Link className="hover:text-white" href="/contacto">Contacto</Link></li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="eyebrow mb-4 text-white/55">Merheje Argentina</p>
          <address className="space-y-1.5 text-sm not-italic">
            <p>{settings.argentina.company}</p>
            <p>{settings.argentina.city}</p>
            <p><a className="hover:text-white" href={waLink(settings.argentina.whatsapp, 'Hola Merheje, quisiera hacer una consulta.')} target="_blank" rel="noopener noreferrer">WhatsApp {settings.argentina.whatsapp}</a></p>
            <p><a className="break-all hover:text-white" href={`mailto:${settings.argentina.email}`}>{settings.argentina.email}</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>Merheje®, Unhex® y Curvex® son marcas registradas. Las imágenes son ilustrativas: puede haber pequeñas variaciones en el producto final.</p>
          <p>© {new Date().getFullYear()} Merheje Argentina</p>
        </div>
      </div>
    </footer>
  );
}
