# Merheje · sitio corporativo (demo)

Next.js 16 (App Router) + TypeScript + Tailwind 4, con GSAP, Lenis y componentes de React Bits.
Sin base de datos: todo el contenido está en `src/data/seed.ts`.

Vista previa (privada, noindex): proyecto Vercel `merheje-web`, se publica en cada push a `main`.

## Comandos
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Variables de entorno (ver `.env.example`)
- `NEXT_PUBLIC_SITE_URL`: URL pública (canonical, sitemap, Open Graph).
- `NEXT_PUBLIC_NOINDEX`: dejar en `true` hasta aprobar la demo (agrega `noindex` y bloquea robots.txt).
- `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_GA_ID`: opcionales; vacíos no cargan nada.

## Editar contenido
- Marcas, líneas, categorías, productos, novedades, hitos, distribuidores y datos de contacto: `src/data/seed.ts`.
- Imágenes: `public/products`, `public/campaign`, `public/brand`.
- WhatsApp: completar `settings.whatsapp` cuando la empresa confirme el número; los botones aparecen solos.

## Formularios
No hay servidor de formularios: validan los datos y abren el correo del usuario con el mensaje listo para enviar a la casilla oficial.

## Fuentes
Catálogo oficial Merheje 2024 (ES) y sitios oficiales merheje.com.br, unhex.com.br, meiasflow.com.br. Cada producto indica su fuente.
