import Link from 'next/link';
import BrandLogo from './BrandLogo';
import SocialLinks from './SocialLinks';
import { waLink } from '@/lib/site';
import type { Brand, SiteSettings } from '@/data/types';

export default function Footer({ brands, settings }: { brands: Brand[]; settings: SiteSettings }) {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <BrandLogo brand={{ name: 'Merheje', logo: '/brand/merheje.svg', colors: { primary: '#fff', accent: '', soft: '', ink: '' } }} color="#ffffff" className="h-8" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            Durante {settings.yearsClaim}, Merheje ha creado, innovado y fabricado una amplia gama de accesorios para el cuidado personal.
          </p>
          <SocialLinks socials={settings.argentina.socials} owner="Merheje Argentina" className="mt-6 text-white" />
        </div>
        <nav aria-label="Marcas" className="md:col-span-2">
          <p className="eyebrow mb-4 text-white/50">Marcas</p>
          <ul className="space-y-2.5 text-sm">
            {brands.map((b) => (
              <li key={b.slug}><Link className="hover:text-white" href={`/marcas/${b.slug}`}>{b.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Sitio" className="md:col-span-2">
          <p className="eyebrow mb-4 text-white/50">Explorar</p>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="hover:text-white" href="/productos">Catálogo</Link></li>
            <li><Link className="hover:text-white" href="/best-sellers">Best Sellers</Link></li>
            <li><Link className="hover:text-white" href="/novedades">Novedades</Link></li>
            <li><Link className="hover:text-white" href="/nosotros">Nosotros</Link></li>
            <li><Link className="hover:text-white" href="/donde-comprar">Dónde comprar</Link></li>
            <li><Link className="hover:text-white" href="/distribuidores">Distribuidores</Link></li>
            <li><Link className="hover:text-white" href="/contacto">Contacto</Link></li>
          </ul>
        </nav>
        <div className="space-y-8 md:col-span-4">
          <div>
          <p className="eyebrow mb-4 text-white/50">Argentina</p>
          <address className="space-y-1.5 text-sm not-italic">
            <p>{settings.argentina.company} · {settings.argentina.city}</p>
            <p><a className="hover:text-white" href={waLink(settings.argentina.whatsapp, 'Hola Merheje, quisiera hacer una consulta.')} target="_blank" rel="noopener noreferrer">WhatsApp {settings.argentina.whatsapp}</a></p>
            <p><a className="hover:text-white" href={`mailto:${settings.argentina.email}`}>{settings.argentina.email}</a></p>
          </address>
          </div>
          <div>
          <p className="eyebrow mb-4 text-white/50">Casa matriz (Brasil)</p>
          <address className="space-y-1.5 text-sm not-italic">
            <p>{settings.address}</p>
            <p><a className="hover:text-white" href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`}>{settings.phone}</a></p>
            <p><a className="hover:text-white" href={`mailto:${settings.email}`}>{settings.email}</a></p>
          </address>
          <p className="mt-5 text-sm">
            <a className="underline decoration-white/30 underline-offset-4 hover:text-white" href={settings.officialSite} target="_blank" rel="noopener noreferrer">Sitio oficial en portugués e inglés ↗</a>
          </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>{settings.legalName} · Merheje®, Mereje®, Merege®, Unhex®, Curvex®, Creativity®, Zing Zoing® y Legere® son marcas registradas.</p>
          <p>© {new Date().getFullYear()} Merheje</p>
        </div>
      </div>
    </footer>
  );
}
