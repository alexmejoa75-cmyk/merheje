import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { SITE_URL, NOINDEX } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Merheje · Accesorios de cuidado personal desde hace 75 años', template: '%s · Merheje' },
  description:
    'Merheje, Unhex, Curvex y Flow: alicates, cortaúñas, pinzas, tijeras, pulidores, pestañas y medias de compresión. Catálogo oficial, marcas y contacto comercial para distribuidores.',
  applicationName: 'Merheje',
  openGraph: { type: 'website', locale: 'es_AR', siteName: 'Merheje', images: [{ url: '/campaign/super-full.webp', width: 1455, height: 667, alt: 'Merheje línea Super' }] },
  twitter: { card: 'summary_large_image' },
  robots: NOINDEX ? { index: false, follow: false, googleBot: { index: false, follow: false } } : { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
  icons: { icon: '/favicon.ico' },
};

export const viewport: Viewport = { themeColor: '#481F6D', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="es-AR" className={`${inter.variable} ${outfit.variable}`}>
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
