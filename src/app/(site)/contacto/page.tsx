import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import InquiryForm from '@/components/forms/InquiryForm';
import SocialLinks from '@/components/SocialLinks';
import { getSettings } from '@/lib/data';
import { waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Contactá a Merheje: casa matriz en Barueri, São Paulo, teléfono +55 11 4195-4499 y contato@merheje.com.br.',
  alternates: { canonical: '/contacto' },
};

export default async function Contacto() {
  const s = await getSettings();
  return (
    <>
      <PageHero crumbs={[{ name: 'Contacto', href: '/contacto' }]} eyebrow="Contacto" title="Hablemos" intro={<p>Consultas generales, de comercios o de consumidores. Para compras mayoristas, usá la <Link href="/distribuidores#solicitud" className="font-semibold text-plum underline">solicitud comercial</Link>.</p>} />
      <section className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-medium">Casa matriz</h2>
            <p className="mt-2 text-muted">{s.legalName}</p>
            <address className="mt-1 not-italic text-muted">{s.address}</address>
          </div>
          <ul className="space-y-3">
            <li><span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Teléfono</span><a className="font-display text-xl hover:text-plum" href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</a></li>
            <li><span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Email</span><a className="font-display text-xl hover:text-plum" href={`mailto:${s.email}`}>{s.email}</a></li>
            {s.whatsapp && <li><span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">WhatsApp</span><a className="font-display text-xl hover:text-plum" href={waLink(s.whatsapp, 'Hola, quisiera hacer una consulta.')} target="_blank" rel="noopener noreferrer">{s.whatsapp}</a></li>}
          </ul>
          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Redes</span>
            <SocialLinks socials={s.socials} owner="Merheje" className="mt-3 text-plum" />
          </div>
          <p className="text-sm text-muted">Para Brasil, el sitio oficial en portugués e inglés es <a href={s.officialSite} target="_blank" rel="noopener noreferrer" className="underline">merheje.com.br ↗</a>.</p>
        </div>
        <div className="rounded-[26px] border border-line bg-white p-6 md:p-10">
          <h2 className="font-display mb-6 text-2xl font-medium">Envianos tu consulta</h2>
          <InquiryForm
            to={s.email}
            subject="Consulta desde el sitio"
            fields={[
              { name: 'tipo', label: 'Tipo de consulta', type: 'select', required: true, options: ['General', 'Comercio / punto de venta', 'Consumidor', 'Producto', 'Prensa'] },
              { name: 'nombre', label: 'Nombre y apellido', required: true, autoComplete: 'name', half: true },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
              { name: 'telefono', label: 'Teléfono', type: 'tel', autoComplete: 'tel', half: true },
              { name: 'pais', label: 'País', autoComplete: 'country-name', half: true },
              { name: 'mensaje', label: 'Mensaje', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
