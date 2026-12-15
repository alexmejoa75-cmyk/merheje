import type { Metadata, Viewport } from 'next';
import { Nunito } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { SITE_URL, NOINDEX } from '@/lib/site';

// Nunito: alternativa de Google a Omnes indicada en el manual de identidad de Merheje.
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito', display: 'swap', weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Merheje Argentina · Alicates, pinzas y cortaúñas desde 1950', template: '%s · Merheje Argentina' },
  description:
    'Merheje Argentina: alicates para cutículas, alicates profesionales, pinzas depilatorias, cortaúñas y accesorios de manicura de Merheje, Unhex y Curvex. Más de 75 años de trayectoria. Catálogo digital y consultas comerciales.',
  applicationName: 'Merheje Argentina',
  keywords: ['Merheje Argentina', 'Unhex Argentina', 'Curvex Argentina', 'alicates para cutículas', 'alicates profesionales', 'pinzas depilatorias', 'cortaúñas', 'accesorios de manicura'],
  openGraph: { type: 'website', locale: 'es_AR', siteName: 'Merheje Argentina', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Merheje · Más de 75 años de trayectoria' }] },
  twitter: { card: 'summary_large_image' },
  robots: NOINDEX ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  icons: { icon: '/favicon.ico' },
};

export const viewport: Viewport = { themeColor: '#512D6D', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="es-AR" className={nunito.variable}>
      <body>
        {children}
        {ga && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
