# Merheje Argentina · sitio web (vista previa)

## Dónde está
- Vista previa en Vercel (privada, con `noindex`): proyecto `merheje-web` → https://merheje-web-hailo4.vercel.app
- Código: GitHub `alexmejoa75-cmyk/merheje-web` (privado, cada push a `main` publica) y `alexmejoa75-cmyk/merheje` (público).
- Copia del código: `merheje-codigo.zip` en la carpeta del proyecto.

## Tecnología
Next.js 16 + TypeScript + Tailwind 4 · GSAP · Lenis · React Bits. Sin base de datos: el contenido está en `src/data/` (`seed.ts`, `product-images.ts`, `stores.ts`).
Tipografía: Nunito (alternativa de Google a Omnes indicada en el manual). Color principal: PANTONE 269 `#512D6D`.

## Fuentes usadas
- Catálogo Merheje 2024-25 (ES, 12/2024): productos, códigos, presentaciones y fotos (`public/products`).
- Presentación de productos 2023 (ES-ARG): historia 1950/1981/1993, presencia en América Latina, fotos históricas (`public/history`), ambientaciones (`public/lifestyle`) y fotos de empaques.
- Logos - todos.pdf y logo Merheje 1950: logos vectoriales originales (`public/brand`, `public/brand/lines`).
- Sello 75 años: sello oficial (`public/brand/75-anos.webp`) con la tilde agregada para que diga "AÑOS" en español, a pedido del cliente.
- Manual de identidad: colores y tipografías.
- merheje.com.ar: contacto de Merheje Argentina y 83 puntos de venta.

## Formularios (integración preparada, sin conectar)
`/api/consultas` envía las consultas por email con Resend cuando existen en Vercel:
- `RESEND_API_KEY` (clave de Resend)
- `CONSULTAS_EMAIL_TO` (casilla que recibe, p. ej. grupomonjessrl@gmail.com)
- `CONSULTAS_EMAIL_FROM` (remitente con dominio verificado, p. ej. `Web Merheje <web@merheje.com.ar>`)

Sin esas variables, el formulario abre el correo del usuario con el mensaje listo (no se simula ningún envío).

## Asistente virtual
`/api/asistente` responde con los datos del sitio (catálogo, líneas, historia, puntos de venta publicados y contacto). Nunca da precios, stock, disponibilidad ni promociones.
IA opcional (desconectada): con `ANTHROPIC_API_KEY` en Vercel redacta las respuestas con Claude usando solo esos datos (`ASSISTANT_MODEL` opcional). La clave queda en el servidor.

## Para publicar de verdad
1. `NEXT_PUBLIC_NOINDEX=false` y `NEXT_PUBLIC_SITE_URL` con el dominio final.
2. Conectar el dominio y quitar la protección de despliegue.

## Supabase
El proyecto Supabase "merheje" creado al inicio quedó pausado y el sitio no lo usa. Para borrarlo: supabase.com/dashboard/project/epledikpfbwbzslztvia/settings/general → "Delete project".
