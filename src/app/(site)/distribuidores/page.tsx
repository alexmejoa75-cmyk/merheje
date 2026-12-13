import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import InquiryForm from '@/components/forms/InquiryForm';
import { getBrands, getCatalogs, getDistributors, getSettings } from '@/lib/data';
import { waLink } from '@/lib/site';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Distribuidores y venta mayorista',
  description: 'Información para distribuidores, farmacias, perfumerías y comercios interesados en comercializar Merheje, Unhex, Curvex y Flow.',
  alternates: { canonical: '/distribuidores' },
};

export default async function Distribuidores() {
  const [brands, settings, distributors, catalogs] = await Promise.all([getBrands(), getSettings(), getDistributors(), getCatalogs()]);
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Distribuidores', href: '/distribuidores' }]}
        eyebrow="Canal comercial"
        title="Sumá nuestras marcas a tu negocio"
        intro={<p>Atendemos a distribuidores, farmacias, perfumerías, supermercados y comercios. Completá la solicitud y el equipo comercial te responderá con condiciones y catálogo.</p>}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#solicitud" className="btn btn-primary">Solicitar información mayorista</a>
          {catalogs[0] && <a href={catalogs[0].url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Catálogo oficial (PDF) ↗</a>}
        </div>
      </PageHero>

      <section className="container-x py-14 md:py-20">
        <SectionHeading eyebrow="Puntos de contacto" title="Distribuidores y representantes" intro="Contactos publicados en los sitios oficiales de Merheje en Argentina y Brasil." action={<Link href="/donde-comprar" className="btn btn-ghost shrink-0">Ver puntos de venta en Argentina</Link>} />
        <ul className="grid gap-4 md:grid-cols-2">
          {distributors.map((d) => (
            <li key={d.id} className="rounded-[22px] border border-line bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-magenta">{d.kind} · {d.country}</p>
              <h3 className="font-display mt-2 text-xl font-medium">{d.name}</h3>
              {d.region && <p className="mt-1 text-sm text-muted">{d.region}</p>}
              <ul className="mt-4 space-y-1 text-sm">
                {d.phone && <li><a className="underline-offset-4 hover:underline" href={`tel:${d.phone.replace(/[^+\d]/g, '')}`}>{d.phone}</a></li>}
                {d.email && <li><a className="underline-offset-4 hover:underline" href={`mailto:${d.email}`}>{d.email}</a></li>}
                {d.website && <li><a className="underline-offset-4 hover:underline" href={d.website} target="_blank" rel="noopener noreferrer">{d.website.replace(/^https?:\/\//, '')} ↗</a></li>}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section id="solicitud" className="scroll-mt-20 bg-ink py-16 text-white md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-white/50">Solicitud comercial</p>
            <h2 className="font-display mt-3 text-4xl font-medium leading-tight">Quiero ser distribuidor o revendedor</h2>
            <p className="mt-4 text-white/70">Contanos sobre tu empresa y qué marcas te interesan. El mensaje se envía a {settings.distributorsEmail}.</p>
            <p className="mt-6 text-sm text-white/60">También podés escribir por WhatsApp a <a href={waLink(settings.argentina.whatsapp, 'Hola, quisiera información para distribuir productos Merheje.')} target="_blank" rel="noopener noreferrer" className="underline">{settings.argentina.whatsapp}</a> (Argentina) o llamar a la casa matriz en Brasil: <a href={`tel:${settings.phone.replace(/[^+\d]/g, '')}`} className="underline">{settings.phone}</a>.</p>
          </div>
          <InquiryForm
            tone="dark"
            to={settings.distributorsEmail}
            subject="Solicitud de distribución"
            submitLabel="Enviar solicitud por email"
            fields={[
              { name: 'nombre', label: 'Nombre y apellido', required: true, autoComplete: 'name', half: true },
              { name: 'empresa', label: 'Empresa', required: true, autoComplete: 'organization', half: true },
              { name: 'pais', label: 'País', required: true, autoComplete: 'country-name', half: true },
              { name: 'localidad', label: 'Localidad', required: true, autoComplete: 'address-level2', half: true },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
              { name: 'telefono', label: 'Teléfono', type: 'tel', required: true, autoComplete: 'tel', half: true },
              { name: 'marca', label: 'Marca de interés', type: 'select', required: true, options: [...brands.map((b) => b.name), 'Todas'] },
              { name: 'mensaje', label: 'Mensaje', type: 'textarea' },
            ]}
          />
        </div>
      </section>
    </>
  );
}
