import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import InquiryForm from '@/components/forms/InquiryForm';
import { getSettings } from '@/lib/data';
import { waLink } from '@/lib/site';
import { formsEndpoint, PROVINCIAS } from '@/lib/forms';

export const metadata: Metadata = {
  title: 'Consultas comerciales y distribuidores en Argentina',
  description: 'Consultas comerciales de Merheje Argentina para distribuidores, mayoristas, farmacias, perfumerías, comercios y profesionales: Merheje, Unhex y Curvex.',
  alternates: { canonical: '/distribuidores' },
};

const AUDIENCES = [
  ['Distribuidores', 'Empresas que quieran sumar las marcas a su portafolio.'],
  ['Mayoristas', 'Compras por volumen para abastecer comercios.'],
  ['Farmacias', 'Alicates, pinzas, cortaúñas y la línea Baby & Kids.'],
  ['Perfumerías', 'Accesorios de manicura y Curvex para el cuidado de los ojos.'],
  ['Comercios', 'Bazares, supermercados y tiendas de belleza.'],
  ['Profesionales', 'Manicuras y salones interesados en la línea Merheje Pro.'],
];

export default async function Distribuidores() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Distribuidores', href: '/distribuidores' }]}
        eyebrow="Consultas comerciales · Argentina"
        title="Sumá Merheje, Unhex y Curvex a tu negocio"
        intro={<p>Si tenés un comercio o distribuís productos de cuidado personal, dejanos tu consulta. El equipo de Merheje Argentina te responderá con información sobre productos y canales de compra.</p>}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#solicitud" className="btn btn-primary">Hacer una consulta comercial</a>
          <Link href="/productos" className="btn btn-ghost">Ver el catálogo digital</Link>
        </div>
      </PageHero>

      <section className="container-x py-14 md:py-20">
        <SectionHeading eyebrow="A quién atendemos" title="Consultas para cada tipo de negocio" intro="Las condiciones comerciales se informan de forma personalizada al responder cada consulta." action={<Link href="/donde-comprar" className="btn btn-ghost shrink-0">Ver puntos de venta</Link>} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map(([t, d]) => (
            <li key={t} className="rounded-[22px] border border-line bg-white p-6">
              <h3 className="font-display text-xl">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 rounded-[22px] bg-lilac p-6 text-sm">
          <p className="font-semibold text-plum">{settings.argentina.company} · Merheje Argentina</p>
          <p className="mt-1 text-muted">{settings.argentina.city}</p>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
            <a className="underline-offset-4 hover:underline" href={waLink(settings.argentina.whatsapp, 'Hola, quisiera hacer una consulta comercial.')} target="_blank" rel="noopener noreferrer">WhatsApp {settings.argentina.whatsapp}</a>
            <a className="underline-offset-4 hover:underline" href={`mailto:${settings.argentina.email}`}>{settings.argentina.email}</a>
          </p>
        </div>
      </section>

      <section id="solicitud" className="scroll-mt-20 bg-ink py-16 text-white md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-white/55">Formulario comercial</p>
            <h2 className="font-display mt-3 text-4xl leading-tight">Contanos sobre tu negocio</h2>
            <p className="mt-4 text-white/75">Completá los datos y elegí el tipo de consulta. Respondemos desde {settings.distributorsEmail}.</p>
            <p className="mt-6 text-sm text-white/65">También podés escribir por WhatsApp a <a href={waLink(settings.argentina.whatsapp, 'Hola, quisiera hacer una consulta comercial.')} target="_blank" rel="noopener noreferrer" className="underline">{settings.argentina.whatsapp}</a>.</p>
          </div>
          <InquiryForm
            tone="dark"
            to={settings.distributorsEmail}
            subject="Consulta comercial desde la web"
            submitLabel="Enviar consulta"
            endpoint={formsEndpoint()}
            fields={[
              { name: 'nombre', label: 'Nombre y apellido', required: true, autoComplete: 'name', half: true },
              { name: 'empresa', label: 'Empresa', required: true, autoComplete: 'organization', half: true },
              { name: 'provincia', label: 'Provincia', type: 'select', required: true, options: PROVINCIAS, half: true },
              { name: 'localidad', label: 'Localidad', required: true, autoComplete: 'address-level2', half: true },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
              { name: 'telefono', label: 'Teléfono', type: 'tel', required: true, autoComplete: 'tel', half: true },
              { name: 'tipo', label: 'Tipo de consulta', type: 'select', required: true, options: ['Distribuidor', 'Mayorista', 'Farmacia', 'Perfumería', 'Comercio', 'Profesional', 'Otra'] },
              { name: 'mensaje', label: 'Mensaje', type: 'textarea', required: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
