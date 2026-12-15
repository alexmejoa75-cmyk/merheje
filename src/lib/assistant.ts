import { brands, lines, categories, products, milestones, settings } from '@/data/seed';
import { stores } from '@/data/stores';
import type { Product } from '@/data/types';

/**
 * Asistente virtual de Merheje Argentina.
 * Responde SOLO con datos del catálogo y de los textos oficiales cargados en el sitio (src/data).
 * No es aleatorio: detecta la intención de la pregunta y busca en los datos.
 * Nunca informa precios, stock, disponibilidad, promociones ni puntos de venta que no estén publicados.
 */

export type AssistantLink = { label: string; href: string };
export type AssistantProduct = { slug: string; name: string; image?: string; line?: string; code?: string };
export type AssistantAnswer = { text: string; links: AssistantLink[]; products: AssistantProduct[]; source: 'datos' | 'ia' };

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const STOP = new Set('de del la las el los un una unos unas y o para por con sin que en es son me mi quiero quisiera hola tienen tenes tiene hay sobre cual cuales como donde cuando cuanto cuanta al lo le se su sus mas muy algo alguna alguno favor gracias producto productos merheje busco necesito ver info informacion'.split(' '));

const lineName = Object.fromEntries(lines.map((l) => [l.slug, l.name]));
const brandName = Object.fromEntries(brands.map((b) => [b.slug, b.name]));
const catName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

const WA = `https://wa.me/${settings.argentina.whatsapp.replace(/\D/g, '')}`;
const CONTACT: AssistantLink[] = [
  { label: `WhatsApp ${settings.argentina.whatsapp}`, href: WA },
  { label: settings.argentina.email, href: `mailto:${settings.argentina.email}` },
];
const contactLine = `Podés consultar a Merheje Argentina por WhatsApp (${settings.argentina.whatsapp}) o por email (${settings.argentina.email}).`;

const SYN: Record<string, string> = {
  alicate: 'alicate', alicates: 'alicate', tenaza: 'alicate', tenazas: 'alicate', cuticula: 'cuticulas', cuticulas: 'cuticulas',
  cortaunas: 'cortaunas', cortauna: 'cortaunas', cortaunias: 'cortaunas', 'corta-unas': 'cortaunas', pinza: 'pinza', pinzas: 'pinza', depilar: 'pinza', depiladora: 'pinza', depilatoria: 'pinza', depilatorias: 'pinza',
  tijera: 'tijera', tijeras: 'tijera', lima: 'lima', limas: 'lima', lija: 'lija', lijas: 'lija', pulidor: 'pulidor', pulidores: 'pulidor', espatula: 'espatula', espatulas: 'espatula',
  palillo: 'palillo', palillos: 'palillo', palito: 'palito', kit: 'conjunto', kits: 'conjunto', set: 'conjunto', conjunto: 'conjunto', conjuntos: 'conjunto', estuche: 'estuche', estuches: 'estuche',
  pestana: 'pestanas', pestanas: 'pestanas', rizador: 'modelador', rizadores: 'modelador', encrespador: 'modelador', arqueador: 'modelador', bebe: 'bebes', bebes: 'bebes', nene: 'bebes', ninos: 'bebes', infantil: 'bebes',
  unas: 'unas', una: 'unas', profesional: 'pro', profesionales: 'pro', manicura: 'manicura', manicuria: 'manicura',
};

function tokens(q: string) {
  return norm(q)
    .replace(/[^a-z0-9ñ\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => SYN[w] ?? w);
}

function haystack(p: Product) {
  return norm([p.name, p.type, p.description, brandName[p.brandSlug], lineName[p.lineSlug], catName[p.categorySlug], ...p.features, p.packaging ?? '', ...p.variants.map((v) => `${v.label} ${v.code}`)].join(' '));
}
const INDEX = products.map((p) => ({ p, h: haystack(p), name: norm(p.name) }));

export function searchProducts(q: string, limit = 4) {
  const t = tokens(q);
  const code = q.match(/\b\d{7,8}\b/)?.[0];
  if (code) {
    const hit = products.filter((p) => p.variants.some((v) => v.code === code || v.code.padStart(8, '0') === code.padStart(8, '0')));
    if (hit.length) return hit;
  }
  const modelCode = norm(q).match(/\b([cusk])\s?0?([1-5])\b/);
  if (modelCode && /pro|modelo|codigo|\b[cusk]0/.test(norm(q))) {
    const m = `${modelCode[1].toUpperCase()}0${modelCode[2]}`;
    const hit = products.filter((p) => p.lineSlug === 'pro' && p.variants.some((v) => v.label.includes(m)));
    if (hit.length) return hit;
  }
  if (!t.length) return [];
  return INDEX.map(({ p, h, name }) => {
    let s = 0;
    for (const w of t) {
      if (name.includes(w)) s += 3;
      else if (h.includes(w)) s += 1;
    }
    if (t.every((w) => h.includes(w))) s += 3;
    const cat = norm(`${catName[p.categorySlug]} ${p.type}`);
    for (const w of t) if (cat.includes(w)) s += 2;
    if (p.categorySlug === 'conjuntos' && !t.includes('conjunto')) s -= 1.5;
    if (p.isBestSeller || p.isFeatured) s += 0.2;
    return { p, s };
  })
    .filter((x) => x.s >= Math.max(2, t.length))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.p);
}

const toCard = (p: Product): AssistantProduct => ({ slug: p.slug, name: p.name, image: p.images[0], line: lineName[p.lineSlug], code: p.variants[0]?.code });

function describe(p: Product) {
  const parts = [`**${p.name}** (${lineName[p.lineSlug]}). ${p.description}`];
  if (p.features.length) parts.push(`Características: ${p.features.join(', ')}.`);
  if (p.packaging) parts.push(`Presentación: ${p.packaging}.`);
  if (p.variants.length) parts.push(`Variantes y códigos: ${p.variants.slice(0, 6).map((v) => `${v.label} (${v.code})`).join(', ')}${p.variants.length > 6 ? '…' : ''}.`);
  return parts.join(' ');
}

const has = (q: string, ...words: string[]) => words.some((w) => new RegExp(`\\b${w}`, 'i').test(q));

export function answer(question: string): AssistantAnswer {
  const q = norm(question.trim()).slice(0, 400);
  const out = (text: string, links: AssistantLink[] = [], prods: Product[] = []): AssistantAnswer => ({ text, links, products: prods.map(toCard), source: 'datos' });

  if (!q) return out('Escribí tu consulta sobre productos, marcas, líneas, historia o contacto comercial.');

  // Precios, stock, promociones, envíos: nunca se inventan.
  if (has(q, 'precio', 'cuanto sale', 'cuanto salen', 'que sale', 'cuesta', 'cuestan', 'vale', 'valor', 'costo', 'stock', 'disponib', 'hay en', 'promo', 'oferta', 'descuento', 'cuotas', 'envio', 'envian', 'comprar online', 'tienda online', 'pagar', 'pago')) {
    return out(`El sitio no publica precios, stock, disponibilidad, promociones ni condiciones de venta, así que no puedo informarlos. ${contactLine} También podés ver los puntos de venta publicados.`, [...CONTACT, { label: 'Dónde comprar', href: '/donde-comprar' }]);
  }

  // Dónde comprar / puntos de venta (solo el listado publicado).
  if (has(q, 'donde compr', 'donde consig', 'donde lo encuentr', 'donde encuentr', 'punto de venta', 'puntos de venta', 'local', 'locales', 'sucursal', 'negocio cerca', 'cerca de')) {
    const words = q.split(/\s+/).filter((w) => w.length > 3);
    const hits = stores.filter((s) => words.some((w) => norm(`${s.locality} ${s.zone}`).includes(w)));
    if (hits.length) {
      const list = hits.slice(0, 6).map((s) => `${s.locality}: ${s.address}`).join(' · ');
      return out(`Según el listado publicado por Merheje Argentina, hay ${hits.length} punto${hits.length > 1 ? 's' : ''} de venta que coincide${hits.length > 1 ? 'n' : ''}: ${list}${hits.length > 6 ? '…' : ''}. Te recomiendo confirmar disponibilidad antes de ir.`, [{ label: 'Ver todos los puntos de venta', href: '/donde-comprar' }, CONTACT[0]]);
    }
    return out(`Hay ${stores.length} puntos de venta publicados en Argentina (CABA, GBA, Neuquén y Entre Ríos, entre otros). Podés filtrarlos por zona y localidad. Si no encontrás uno cerca, ${contactLine.charAt(0).toLowerCase() + contactLine.slice(1)}`, [{ label: 'Dónde comprar', href: '/donde-comprar' }, CONTACT[0]]);
  }

  // Canal comercial.
  if (has(q, 'distribui', 'mayorist', 'revend', 'reventa', 'por mayor', 'al por mayor', 'farmacia', 'perfumeria', 'comercio', 'mi negocio', 'vender', 'comercial', 'proveedor')) {
    return out(`Para consultas comerciales (distribuidores, mayoristas, farmacias, perfumerías, comercios y profesionales) completá el formulario comercial o escribí a Merheje Argentina. Las condiciones se informan de forma personalizada; no tengo esa información. ${contactLine}`, [{ label: 'Formulario comercial', href: '/distribuidores#solicitud' }, ...CONTACT]);
  }

  // Contacto.
  if (has(q, 'contacto', 'contactar', 'telefono', 'whatsapp', 'mail', 'email', 'correo', 'llamar', 'direccion', 'redes', 'instagram', 'facebook')) {
    return out(`Merheje Argentina (${settings.argentina.company}, ${settings.argentina.city}). WhatsApp: ${settings.argentina.whatsapp}. Email: ${settings.argentina.email}. En Instagram: @merheje.argentina.`, [...CONTACT, { label: 'Página de contacto', href: '/contacto' }]);
  }

  // Historia.
  if (has(q, 'historia', 'origen', 'fundad', 'fundacion', 'desde cuando', 'anos', 'aniversario', '1950', '1981', '1993', 'fabrica', 'empresa', 'quienes son', 'quien es')) {
    const tl = milestones.filter((m) => /^\d{4}$/.test(m.year)).map((m) => `${m.year}: ${m.text}`).join(' ');
    return out(`Merheje tiene más de 75 años de trayectoria. ${tl} Hoy está presente en casi todos los países de América Latina con las marcas Merheje, Unhex y Curvex.`, [{ label: 'Nosotros', href: '/nosotros' }]);
  }

  // Diferencias entre líneas.
  const mentioned = lines.filter((l) => {
    const n = norm(l.name.replace(/^(Merheje|Unhex) /, ''));
    return q.includes(n) || q.includes(norm(l.slug.replace('-', ' ')));
  });
  if (mentioned.length >= 2 || (has(q, 'diferencia', 'diferencias', 'distinto', 'conviene', 'comparar', 'versus', 'vs') && mentioned.length)) {
    const ls = mentioned.length ? mentioned : lines;
    const text = ls.map((l) => `**${l.name}**: ${l.tagline}. ${l.description}`).join(' ');
    return out(`${text} Si me contás para qué lo vas a usar, te muestro productos de cada línea.`, ls.map((l) => ({ label: `Ver ${l.name}`, href: `/productos?linea=${l.slug}` })));
  }

  // Productos (por código, nombre, tipo).
  const found = searchProducts(question);
  if (found.length) {
    const head = found.length === 1 ? describe(found[0]) : `Encontré ${found.length} productos relacionados. ${describe(found[0])}`;
    return out(`${head} No informo precios ni stock: para eso, consultá a Merheje Argentina.`, [{ label: 'Ver en el catálogo', href: `/productos/${found[0].slug}` }, { label: 'Buscar en el catálogo', href: `/productos?q=${encodeURIComponent(question.slice(0, 60))}` }], found);
  }

  // Marca o línea sola.
  const brand = brands.find((b) => q.includes(norm(b.name)));
  if (brand) {
    const ls = lines.filter((l) => l.brandSlug === brand.slug).map((l) => l.name).join(', ');
    return out(`**${brand.name}**: ${brand.summary} Líneas: ${ls}.`, [{ label: `Marca ${brand.name}`, href: `/marcas/${brand.slug}` }, { label: 'Productos', href: `/productos?marca=${brand.slug}` }]);
  }
  if (mentioned.length === 1) {
    const l = mentioned[0];
    return out(`**${l.name}**: ${l.tagline}. ${l.description}`, [{ label: `Ver productos ${l.name}`, href: `/productos?linea=${l.slug}` }]);
  }

  if (has(q, 'hola', 'buenas', 'buen dia', 'ayuda', 'que podes', 'que haces')) {
    return out('¡Hola! Puedo ayudarte con productos (por nombre, tipo o código), marcas y líneas, diferencias entre líneas, historia de Merheje, puntos de venta publicados y contacto comercial. ¿Qué estás buscando?');
  }

  return out(`No tengo información sobre eso en el catálogo ni en los datos oficiales del sitio, así que prefiero no inventar una respuesta. ${contactLine}`, CONTACT);
}

/** Contexto para la IA (si se activa): solo datos oficiales cargados en el sitio. */
export function knowledgeFor(question: string) {
  const found = searchProducts(question, 6);
  return [
    `Empresa: Merheje Argentina (${settings.argentina.company}, ${settings.argentina.city}). WhatsApp ${settings.argentina.whatsapp}. Email ${settings.argentina.email}.`,
    `Historia: ${milestones.map((m) => `${m.year}: ${m.title}. ${m.text}`).join(' ')}`,
    `Marcas: ${brands.map((b) => `${b.name}: ${b.summary}`).join(' ')}`,
    `Líneas: ${lines.map((l) => `${l.name} (${l.tagline}): ${l.description}`).join(' ')}`,
    `Puntos de venta publicados: ${stores.length}, listados en /donde-comprar.`,
    found.length ? `Productos relevantes: ${found.map(describe).join(' ')}` : 'No se encontraron productos relevantes para la pregunta.',
  ].join('\n');
}
