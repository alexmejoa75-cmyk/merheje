import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import AssistantWidget from '@/components/AssistantWidget';
import { getBrands, getSettings } from '@/lib/data';


export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [brands, settings] = await Promise.all([getBrands(), getSettings()]);
  return (
    <>
      <SmoothScroll />
      <Header brands={brands.map(({ slug, name, tagline, logo, colors }) => ({ slug, name, tagline, logo, colors }))} />
      <main id="contenido">{children}</main>
      <Footer brands={brands} settings={settings} />
      <AssistantWidget />
      <WhatsAppFloat number={settings.whatsapp} />
    </>
  );
}
