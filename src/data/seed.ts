import type { Brand, Line, Category, Product, NewsItem, Milestone, Distributor, CatalogFile, SiteSettings, Variant } from './types';

/*
 * Contenido del sitio de Merheje Argentina. Fuentes oficiales entregadas por la empresa:
 *  - Catálogo Merheje 2024-25 en español (12/2024): productos, códigos, presentaciones y fotos.
 *  - Presentación de productos Merheje 2023 (ES-ARG): historia, fotos de empaques y ambientaciones.
 *  - Manual de identidad Merheje y "Logos - todos": colores y logos oficiales.
 *  - merheje.com.ar: datos de contacto y puntos de venta en Argentina.
 * Lo que no se pudo verificar NO se incluye (ver LEEME / informe).
 * Es la única fuente de datos del sitio: para editar productos, marcas o novedades, modificar este archivo.
 */

const CAT = 'Catálogo Merheje 2024-25 (ES)';
const PRES = 'Presentación de productos 2023 (ARG)';
import { productImages } from './product-images';

export const settings: SiteSettings = {
  companyName: 'Merheje Argentina',
  legalName: 'Grupo Monjes S.R.L.',
  address: 'Ciudad Autónoma de Buenos Aires, Argentina',
  phone: '+54 11 3509-0004',
  email: 'grupomonjessrl@gmail.com',
  whatsapp: '+54 11 3509-0004', // WhatsApp comercial publicado en merheje.com.ar
  salesEmail: 'grupomonjessrl@gmail.com',
  distributorsEmail: 'grupomonjessrl@gmail.com',
  socials: {
    instagram: 'https://www.instagram.com/merheje.argentina',
    facebook: 'https://www.facebook.com/merheje.argentina',
    youtube: 'https://www.youtube.com/@merhejeargentina',
    tiktok: 'https://www.tiktok.com/@merhejeargentina',
    x: 'https://x.com/MerhejeA',
    linkedin: 'https://www.linkedin.com/company/grupo-monjes-srl/',
  },
  officialSite: 'https://www.merheje.com.ar',
  yearsClaim: 'Más de 75 años',
  argentina: {
    company: 'Grupo Monjes S.R.L.',
    city: 'Ciudad Autónoma de Buenos Aires, Argentina',
    phone: '11 3509-0004',
    whatsapp: '+54 11 3509-0004',
    email: 'grupomonjessrl@gmail.com',
    website: 'https://www.merheje.com.ar',
    socials: {
      instagram: 'https://www.instagram.com/merheje.argentina',
      facebook: 'https://www.facebook.com/merheje.argentina',
      youtube: 'https://www.youtube.com/@merhejeargentina',
      tiktok: 'https://www.tiktok.com/@merhejeargentina',
      x: 'https://x.com/MerhejeA',
      linkedin: 'https://www.linkedin.com/company/grupo-monjes-srl/',
    },
  },
};

export const brands: Brand[] = [
  {
    slug: 'merheje',
    name: 'Merheje',
    tagline: 'Innovar, innovar, innovar.',
    summary:
      'Accesorios de manicura y cuidado personal: alicates, pinzas, tijeras, espátulas, limas y pulidores, organizados en cinco líneas para cada tipo de público.',
    story: [
      'Desde 1950 —más de 75 años de trayectoria—, Merheje ha creado, innovado y fabricado una amplia gama de accesorios para el cuidado personal. Invierte en tecnología, tendencias de moda, colores, formas y diferentes temas para dotar a sus productos de funcionalidad, ergonomía, modernidad, higiene y seguridad.',
      'La línea Merheje Super, que innova desde 1992, fue pionera en la fabricación de alicates con mango de plástico: según el catálogo oficial, el primer alicate con mango plástico de Brasil. La inspección del afilado se realiza uno por uno mediante microscopio.',
      'Hoy la marca se organiza en las líneas Super, Basic, Touch Super, Pro y Teens Super, pensadas para hombres y mujeres, adolescentes y adultos, del uso cotidiano al profesional.',
    ],
    audience: 'Consumidoras y consumidores de todas las edades, y profesionales de manicura que buscan precisión.',
    differentiators: [
      'Pionera en alicates con mango plástico en Brasil (línea Super, desde 1992)',
      'Inspección del afilado uno por uno con microscopio',
      'Puntas de acero inoxidable, afiladas de fábrica',
      'Productos esterilizables (hasta 125 °C o 170 °C según el modelo)',
    ],
    colors: { primary: '#512D6D', accent: '#DA1884', soft: '#F4EFF7', ink: '#26133A' },
    logo: '/brand/merheje.svg',
    heroImage: '/lifestyle/super.webp',
    socials: {},
    sort: 1,
    published: true,
  },
  {
    slug: 'unhex',
    name: 'Unhex',
    tagline: 'Tradición y calidad desde 1950.',
    summary:
      'Cortaúñas, alicates y tijeras. Una línea de cuidado personal reconocida por su tradición y calidad desde 1950, que se volvió sinónimo de categoría en Brasil.',
    story: [
      'Unhex es una línea de productos de cuidado personal reconocida por su tradición y calidad desde 1950. Siendo reconocida por la tradición y calidad, la línea Unhex se volvió sinónimo de categoría en Brasil.',
      'La selección Merheje Unhex reúne los productos más vendidos de la marca, según el catálogo oficial. A ella se suman Unhex Baby & Kids, pensada para la seguridad de los más pequeños; Unhex Sport, con estuches de viaje; y la Línea X (X·70, X·120 Premium y X·10), con diseños ergonómicos y materiales exclusivos.',
    ],
    audience: 'Toda la familia: adultos, bebés y niños, viajeros y deportistas.',
    differentiators: [
      'Tradición desde 1950',
      'Selección de los más vendidos de la marca (Merheje Unhex)',
      'Cortaúñas para bebés con 3 posiciones de corte',
      'Línea X: ergonomía Ergo Max, materiales X·Poly y resorte X·Spring',
    ],
    colors: { primary: '#0D2D6C', accent: '#96CA4F', soft: '#F1F7E8', ink: '#0B1F45' },
    logo: '/brand/unhex.svg',
    heroImage: '/lifestyle/unhex.webp',
    socials: {},
    sort: 2,
    published: true,
  },
  {
    slug: 'curvex',
    name: 'Curvex',
    tagline: 'Brilla con estilo.',
    summary:
      'Accesorios para los ojos con un estilo retro-moderno: modeladores de pestañas y pestañas postizas en empaques coloridos y atractivos.',
    story: [
      'Curvex propone accesorios para los ojos con un estilo retro-moderno. Sus empaques son coloridos y atractivos en el punto de venta.',
      'El catálogo 2024-25 incluye modeladores de pestañas con repuesto gratis y pestañas postizas en cinco modelos, que vienen en un estuche exclusivo para conservarlas después de su uso.',
    ],
    audience: 'Público que busca accesorios de maquillaje para ojos con una estética pop.',
    differentiators: ['Modelador de pestañas con repuesto gratis', 'Pestañas postizas con estuche exclusivo', 'Estética retro-moderna'],
    colors: { primary: '#DA1884', accent: '#512D6D', soft: '#FDEEF6', ink: '#1A1A1A' },
    logo: '/brand/curvex.svg',
    heroImage: '/lifestyle/curvex.webp',
    socials: {},
    sort: 3,
    published: true,
  },
];

export const lines: Line[] = [
  { slug: 'super', brandSlug: 'merheje', name: 'Merheje Super', tagline: 'El mejor costo-beneficio', description: 'Alicates para cutículas y uñas enfocados en el día a día de la mujer. Fue pionera en alicates con mango de plástico (innovando desde 1992). La variedad de colores traduce la alegría del portafolio.', color: '#DA1884', logo: '/brand/lines/super.svg', image: '/lifestyle/super.webp', sort: 1 },
  { slug: 'basic', brandSlug: 'merheje', name: 'Merheje Basic', tagline: 'El mejor costo-beneficio', description: 'Pinzas, tijeras, espátulas, palillos, lijas, limas y pulidores para el día a día, para quien necesita estar siempre con la belleza impecable.', color: '#E06287', logo: '/brand/lines/basic.svg', image: '/lifestyle/basic.webp', sort: 2 },
  { slug: 'touch-super', brandSlug: 'merheje', name: 'Merheje Touch Super', tagline: 'Diseño + comodidad', description: 'Diseño ergonómico y único, con mango recubierto de goma que proporciona un mayor confort.', color: '#FF671F', logo: '/brand/lines/touch-super.svg', image: '/lifestyle/touch-super.webp', sort: 3 },
  { slug: 'pro', brandSlug: 'merheje', name: 'Merheje Pro', tagline: 'Calidad en los detalles', description: 'Productos con enfoque en el uso profesional, desarrollados dentro de los más altos estándares de calidad exigidos por el mercado. Para quien busca precisión y tecnología.', color: '#A7A8AA', logo: '/brand/lines/pro.svg', image: '/lifestyle/pro.webp', sort: 4 },
  { slug: 'teens-super', brandSlug: 'merheje', name: 'Merheje Teens Super', tagline: 'Brille con estilo', description: 'Colores vibrantes desarrollados para el público joven que busca en productos diferentes su estilo propio.', color: '#AA0061', logo: '/brand/lines/teens-super.svg', image: '/lifestyle/teens-super.webp', sort: 5 },
  { slug: 'merheje-unhex', brandSlug: 'unhex', name: 'Merheje Unhex', tagline: 'Los más vendidos', description: 'Selección especial de los productos más vendidos de la marca Unhex, según el catálogo 2024-25.', color: '#0D2D6C', logo: '/brand/unhex.svg', image: '/products/unhex-cortaunas-cadena-2.webp', sort: 1 },
  { slug: 'unhex', brandSlug: 'unhex', name: 'Unhex', tagline: 'Productos con categoría', description: 'Reconocida por la tradición y calidad, la línea Unhex se volvió sinónimo de categoría en Brasil.', color: '#0D2D6C', logo: '/brand/unhex.svg', image: '/lifestyle/unhex.webp', sort: 2 },
  { slug: 'baby-kids', brandSlug: 'unhex', name: 'Unhex Baby & Kids', tagline: 'Seguridad para los pequeños', description: 'Productos ideales para la seguridad de los bebés, con tamaños y formas pensados para sus uñas frágiles.', color: '#5BC2E7', logo: '/brand/lines/baby-kids.svg', image: '/lifestyle/baby-kids.webp', sort: 3 },
  { slug: 'sport', brandSlug: 'unhex', name: 'Unhex Sport', tagline: 'Perfectos para su viaje', description: 'Estuches higiénicos y compactos con mosquetón, para llevar los cortaúñas en la mochila, la cartera o la maleta.', color: '#D5652C', logo: '/brand/lines/sport.svg', image: '/lifestyle/sport.webp', sort: 4 },
  { slug: 'x70', brandSlug: 'unhex', name: 'Unhex X-70', tagline: 'Ergo Max: ergonomía, comodidad, control', description: 'Alicate y cortaúñas con ergonomía Ergo Max, diseño exclusivo y mango con agarre.', color: '#D5652C', logo: '/brand/lines/x70.webp', image: '/products/x70-alicate-unas-2.webp', sort: 5 },
  { slug: 'x120', brandSlug: 'unhex', name: 'Unhex X-120 Premium', tagline: 'Materiales X·Poly', description: 'Alicate y cortaúñas premium con materiales exclusivos X·Poly y mix de materiales premium.', color: '#CC2229', logo: '/brand/lines/x120.svg', image: '/products/x120-alicate-unas.webp', sort: 6 },
  { slug: 'x10', brandSlug: 'unhex', name: 'Unhex X-10', tagline: 'Resorte interior X·Spring', description: 'Alicate con mango texturizado y resorte interior, y cortaúñas de formato innovador con 3 posiciones de corte.', color: '#95C14E', logo: '/brand/lines/x10.svg', image: '/products/x10-alicate-unas-2.webp', sort: 7 },
  { slug: 'curvex', brandSlug: 'curvex', name: 'Curvex', tagline: 'Brilla con estilo', description: 'Accesorios para los ojos con estilo retro-moderno.', color: '#DA1884', logo: '/brand/curvex.svg', image: '/lifestyle/curvex.webp', sort: 1 },
];

export const categories: Category[] = [
  { slug: 'alicates-cuticulas', name: 'Alicates para cutículas', sort: 1 },
  { slug: 'alicates-unas', name: 'Alicates para uñas', sort: 2 },
  { slug: 'cortaunas', name: 'Cortaúñas', sort: 3 },
  { slug: 'pinzas', name: 'Pinzas depiladoras', sort: 4 },
  { slug: 'tijeras', name: 'Tijeras', sort: 5 },
  { slug: 'espatulas-palitos', name: 'Espátulas y palitos', sort: 6 },
  { slug: 'limas-pulidores', name: 'Limas, lijas y pulidores', sort: 7 },
  { slug: 'conjuntos', name: 'Conjuntos y kits', sort: 8 },
  { slug: 'estuches', name: 'Estuches de viaje', sort: 9 },
  { slug: 'pestanas', name: 'Pestañas', sort: 10 },
];

const C = {
  rosado: '#EE7FB3', violeta: '#8E6BBE', azul: '#4FB6E3', verde: '#3DBE9A', amarillo: '#F5D33B', naranja: '#F39237',
  rojo: '#D9302B', pink: '#E6007E', verdeLimon: '#8CC63F', negro: '#1A1A1A', mix: '#BBBBBB',
};
const v = (label: string, code: string, color?: string): Variant => ({ label, code, color });

let order = 0;
type P = Omit<Product, 'sort' | 'published' | 'market' | 'isNew' | 'isFeatured' | 'isBestSeller' | 'images'> & {
  images?: string[]; isNew?: boolean; isFeatured?: boolean; isBestSeller?: boolean; market?: string;
};
const p = (x: P): Product => ({
  isNew: false, isFeatured: false, isBestSeller: false,
  market: 'Consultá disponibilidad y condiciones comerciales con Merheje Argentina.',
  images: productImages[x.slug] ?? [],
  ...x,
  sort: ++order,
  published: true,
});

const INOX = 'Acero inoxidable';

export const products: Product[] = [
  // ───────── Merheje Super
  p({ slug: 'super-alicate-unas', name: 'Alicate para uñas Super', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'alicates-unas', type: 'Alicate', description: 'Lanzamiento del catálogo 2024-25: alicate para uñas de la línea Merheje Super, con mango de color y corte de acero inoxidable.', features: ['Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: INOX, packaging: 'Blíster individual · cajas de 1 docena', variants: [v('Rosado', '02010131', C.rosado), v('Amarillo', '02010132', C.amarillo), v('Naranja', '02010133', C.naranja), v('Verde', '02010130', C.verde), v('Mix', '50050050', C.mix)], isNew: true, isFeatured: true, source: `${CAT}, p. 4 (Lanzamientos)` }),
  p({ slug: 'super-alicate-cuticulas', name: 'Alicate para cutículas Super', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'El alicate que dio origen a la línea Super. Según el catálogo oficial, Merheje fabricó el primer alicate con mango plástico de Brasil. Afilado de fábrica y punta de acero inoxidable.', features: ['Innovación: primer alicate con mango plástico de Brasil', 'Afilado de fábrica', 'Punta en acero inoxidable', 'Esterilizable (máx. 125 °C)', 'Inspección del afilado con microscopio'], materials: 'Mango plástico · punta de acero inoxidable', packaging: 'Blíster individual · cajas de 5 o 6 docenas', variants: [v('Rosado', '02010001', C.rosado), v('Violeta', '02010017', C.violeta), v('Azul', '02010007', C.azul), v('Verde', '02010006', C.verde), v('Surtido', '50050116', C.mix)], isFeatured: true, source: `${CAT}, p. 5` }),
  p({ slug: 'super-alicate-cuticulas-perlado', name: 'Alicate para cutículas Super con efecto perlado', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'Versión del alicate Super con mango de efecto perlado.', features: ['Mango con efecto perlado', 'Afilado de fábrica', 'Punta en acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: 'Mango plástico perlado · punta de acero inoxidable', packaging: 'Blíster individual · cajas de 3 o 6 docenas', variants: [v('Naranja', '02010031', C.naranja), v('Rojo', '02010032', C.rojo), v('Verde', '02010033', C.verde), v('Pink', '02010034', C.pink), v('Surtido', '50050136', C.mix)], source: `${CAT}, p. 5` }),
  p({ slug: 'super-alicate-cuticulas-espatula', name: 'Alicate para cutículas Super con espátula', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'Alicate para cutículas Super presentado junto con espátula.', features: ['Afilado de fábrica', 'Punta en acero inoxidable', 'Esterilizable (máx. 125 °C)'], packaging: 'Blíster · cajas de 5 o 6 docenas', variants: [v('Rosado', '02010020', C.rosado), v('Violeta', '02010024', C.violeta), v('Verde', '02010021', C.verde), v('Surtido', '50050172', C.mix)], source: `${CAT}, p. 5` }),
  p({ slug: 'super-alicate-cuticulas-estampado', name: 'Alicate para cutículas Super con mango estampado', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'Alicate Super con mango decorado y espátula. Versión 1: estrellas, flores, corazones y anillos. Versión 2: besos, frases y mariposas.', features: ['Mango decorado', 'Incluye espátula', 'Punta en acero inoxidable'], packaging: 'Blíster · cajas de 3 o 6 docenas', variants: [v('Estrellas', '02010037'), v('Flores', '02010038'), v('Corazones', '02010039'), v('Anillos', '02010040'), v('Surtido v.1', '50050137'), v('Surtido v.2 (besos, frases, mariposas)', '50050142')], source: `${CAT}, p. 6` }),
  p({ slug: 'super-alicate-cuticulas-lija-palillo', name: 'Alicate para cutículas Super + lija + palillo', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Lanzamiento del catálogo 2024-25: alicate para cutículas Super acompañado de lija y palillo.', features: ['Alicate + lija + palillo'], packaging: 'Blíster · caja de 1 docena', variants: [v('Rosa', '02010117', C.rosado)], isNew: true, source: `${CAT}, p. 4 (Lanzamientos)` }),
  p({ slug: 'super-alicate-cuticulas-pinza', name: 'Alicate para cutículas Super + pinza', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Lanzamiento del catálogo 2024-25: alicate para cutículas Super junto a una pinza.', features: ['Alicate + pinza'], packaging: 'Blíster · caja de 1 docena', variants: [v('Rosa', '02010116', C.rosado)], isNew: true, source: `${CAT}, p. 4 (Lanzamientos)` }),
  p({ slug: 'super-conjunto-elite', name: 'Conjunto Elite Super', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + pinza + tijera + espátula.', features: ['4 piezas: alicate, pinza, tijera y espátula'], packaging: 'Blíster · cajas de 3 docenas', variants: [v('Rosado', '06010001', C.rosado), v('Violeta', '06010023', C.violeta), v('Azul', '06010012', C.azul), v('Verde', '06010011', C.verde), v('Surtido', '50050118', C.mix)], isFeatured: true, source: `${CAT}, p. 6` }),
  p({ slug: 'super-conjunto-alicate-espatula-lima', name: 'Conjunto Super alicate + espátula + lima', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + espátula para cutículas + lima para uñas.', features: ['3 piezas'], packaging: 'Blíster · cajas de ½ docena', variants: [v('Rosado', '02010072', C.rosado), v('Violeta', '02010075', C.violeta)], source: `${CAT}, p. 7` }),
  p({ slug: 'super-conjunto-alicate-pinza-decorada', name: 'Conjunto Super alicate + pinza decorada', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + pinza decorada.', features: ['2 piezas'], packaging: 'Blíster · cajas de ½ docena', variants: [v('Rosado', '02010058', C.rosado), v('Violeta', '02010061', C.violeta), v('Azul', '02010060', C.azul), v('Verde', '02010059', C.verde), v('Surtido', '50050177', C.mix)], source: `${CAT}, p. 7` }),
  p({ slug: 'super-conjunto-alicate-cortaunas', name: 'Conjunto Super alicate + cortaúñas', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + cortaúñas.', features: ['2 piezas'], packaging: 'Blíster · cajas de ½ docena', variants: [v('Rosado', '02010054', C.rosado), v('Violeta', '02010057', C.violeta), v('Azul', '02010056', C.azul), v('Verde', '02010055', C.verde), v('Surtido', '50050176', C.mix)], source: `${CAT}, p. 7` }),
  p({ slug: 'super-conjunto-plus', name: 'Conjunto Plus Super', brandSlug: 'merheje', lineSlug: 'super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + espátula + cortaúñas + pinza. También en versión estampada (mariposas / frases).', features: ['4 piezas'], packaging: 'Blíster · cajas de 2 docenas', variants: [v('Rosado', '06010002', C.rosado), v('Violeta', '06010024', C.violeta), v('Azul', '06010009', C.azul), v('Verde', '06010008', C.verde), v('Surtido', '50050117', C.mix), v('Estampados surtido', '50050143')], source: `${CAT}, p. 7` }),

  // ───────── Merheje Basic
  p({ slug: 'basic-pinza-depiladora', name: 'Pinza depiladora Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'pinzas', type: 'Pinza', description: 'Pinza depiladora de punta recta en acero inoxidable. El catálogo oficial presenta a Merheje como el mayor fabricante de pinzas de Brasil.', features: ['Acero inoxidable', 'Agarra perfectamente', 'Esterilizable (máx. 170 °C)', 'Punta recta'], materials: INOX, packaging: 'Embalaje de 2 o 12 unidades · pote de 120 · mini pote de 36', variants: [v('Embalaje 2 un.', '03010002'), v('Embalaje 12 un.', '03010003'), v('Pote 120 un.', '03010004'), v('Mini pote 36 un.', '03010040')], isFeatured: true, source: `${CAT}, p. 8` }),
  p({ slug: 'basic-pinza-depiladora-decorada', name: 'Pinza depiladora decorada Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'pinzas', type: 'Pinza', description: 'Pinzas depiladoras de punta recta con 48 modelos decorados surtidos.', features: ['48 modelos surtidos', 'Punta recta'], packaging: 'Embalaje de 2 o 12 unidades · pote de 120 · mini pote de 36', variants: [v('Embalaje 2 un.', '50050168'), v('Embalaje 12 un.', '03010021'), v('Pote 120 un.', '50050169'), v('Mini pote 36 un.', '03010041')], source: `${CAT}, p. 8` }),
  p({ slug: 'basic-conjunto-pinzas-cortaunas', name: 'Conjunto Basic 2 pinzas decoradas + cortaúñas', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Dos pinzas depiladoras decoradas y un cortaúñas, en colores surtidos.', features: ['3 piezas', 'Colores surtidos'], packaging: 'Blíster · cajas de ½ docena', variants: [v('Surtido', '50050183')], source: `${CAT}, p. 8` }),
  p({ slug: 'basic-tijera-unas', name: 'Tijera para uñas 3 ½" Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'tijeras', type: 'Tijera', description: 'Tijera para uñas de 3 ½" en acero inoxidable, de uso profesional, con punta recta o curva.', features: ['Uso profesional', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster individual', variants: [v('Punta recta', '04010004'), v('Punta curva', '04010008')], source: `${CAT}, p. 9` }),
  p({ slug: 'basic-tijera-anatomica', name: 'Tijera anatómica para uñas 3 ⅝" Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'tijeras', type: 'Tijera', description: 'Tijera para uñas de 3 ⅝" con cabo anatómico.', features: ['Uso profesional', 'Cabo anatómico', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster individual', variants: [v('Punta recta', '04010030'), v('Punta curva', '04010031')], source: `${CAT}, p. 9` }),
  p({ slug: 'basic-palillos-madera', name: 'Palillos de madera Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'espatulas-palitos', type: 'Palillo', description: 'Palillos de madera para manicura, durables.', features: ['Madera', 'Durables'], materials: 'Madera', packaging: 'Embalaje de 6 unidades · pote de 240', variants: [v('Embalaje 6 un.', '07030007'), v('Pote 240 un.', '07030027')], source: `${CAT}, p. 9` }),
  p({ slug: 'basic-espatula-cuticulas', name: 'Espátula para cutículas Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'espatulas-palitos', type: 'Espátula', description: 'Espátula de dos puntas: una para empujar y otra para raspar la cutícula.', features: ['Dos puntas', 'Puntas de acero', 'Esterilizable (máx. 125 °C)'], packaging: 'Individual · embalaje de 6 · pote de 36', variants: [v('Rosado', '05010007', C.rosado), v('Violeta', '05010027', C.violeta), v('Surtido', '50050120', C.mix), v('Pote 36 un. surtido', '05010029')], source: `${CAT}, p. 10` }),
  p({ slug: 'basic-lija-unas', name: 'Lija para uñas Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Lija', description: 'Lija para uñas doble faz.', features: ['Doble faz'], packaging: 'Embalaje de 6 unidades · pote de 108', variants: [v('Embalaje 6 un.', '07030004', C.amarillo), v('Pote 108 un.', '07030028', C.amarillo)], source: `${CAT}, p. 10` }),
  p({ slug: 'basic-lima-safira', name: 'Lima safira para uñas Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Lima', description: 'Lima de acero con mango anatómico.', features: ['Acero', 'Mango anatómico', 'Durable'], packaging: 'Blíster individual', variants: [v('Rosado', '07020001', C.rosado), v('Violeta', '07020005', C.violeta), v('Surtido', '50050107', C.mix)], source: `${CAT}, p. 10` }),
  p({ slug: 'basic-pulidor-super-brillo', name: 'Pulidor súper brillo Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Pulidor de 3 fases con tres funciones: lijar, pulir y dar brillo.', features: ['Lijar', 'Pulir', 'Dar brillo'], packaging: 'Embalaje de 2 unidades', variants: [v('3 fases', '50050113')], source: `${CAT}, p. 11` }),
  p({ slug: 'basic-pulidor-01', name: 'Pulidor de uñas 01 Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Pulidor de 7 fases para lijar y dar brillo.', features: ['7 fases', 'Lijar y dar brillo'], variants: [v('7 fases', '50050337')], source: `${CAT}, p. 11` }),
  p({ slug: 'basic-pulidor-02', name: 'Pulidor de uñas 02 Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Pulidor de 6 fases para lijar y dar brillo.', features: ['6 fases', 'Lijar y dar brillo'], variants: [v('6 fases', '50050338')], source: `${CAT}, p. 11` }),
  p({ slug: 'basic-pulidor-03', name: 'Pulidor de uñas 03 Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Pulidor de 4 fases para lijar y dar brillo.', features: ['4 fases', 'Lijar y dar brillo'], variants: [v('4 fases', '50050339')], source: `${CAT}, p. 11` }),
  p({ slug: 'basic-pulidor-04', name: 'Pulidor de uñas 04 Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Pulidor de 7 fases para lijar y dar brillo.', features: ['7 fases', 'Lijar y dar brillo'], variants: [v('7 fases', '50050340')], source: `${CAT}, p. 12` }),
  p({ slug: 'basic-pulidor-05', name: 'Pulidor de uñas 05 Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Pulidor de 3 fases para lijar y dar brillo.', features: ['3 fases', 'Lijar y dar brillo'], variants: [v('3 fases', '50050341')], source: `${CAT}, p. 12` }),
  p({ slug: 'basic-pulidor-06', name: 'Pulidor de uñas 06 Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Bloque pulidor de 4 caras para lijar y dar brillo.', features: ['4 caras', 'Lijar y dar brillo'], variants: [v('4 caras', '50050342')], source: `${CAT}, p. 12` }),
  p({ slug: 'basic-pulidor-07', name: 'Pulidor de uñas 07 Basic', brandSlug: 'merheje', lineSlug: 'basic', categorySlug: 'limas-pulidores', type: 'Pulidor', description: 'Bloque pulidor lavable de 4 funciones: lijar, pulir, dar acabado y dar brillo.', features: ['Lavable', 'Lijar', 'Pulir', 'Acabado', 'Dar brillo'], variants: [v('4 fases', '50050147')], source: `${CAT}, p. 12` }),

  // ───────── Merheje Touch Super
  p({ slug: 'touch-alicate-cuticulas', name: 'Alicate para cutículas Touch Super', brandSlug: 'merheje', lineSlug: 'touch-super', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'Alicate de diseño ergonómico con mango recubierto de goma para un mayor confort.', features: ['Mango de goma', 'Afilado de fábrica', 'Punta en acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: 'Mango recubierto de goma · punta de acero inoxidable', packaging: 'Blíster · cajas de 3 o 5 docenas', variants: [v('Amarillo / violeta', '20010165', C.amarillo), v('Verde / pink', '20010168', C.verde), v('Violeta / naranja', '20010167', C.violeta), v('Surtido', '20050065', C.mix)], isFeatured: true, source: `${CAT}, p. 13` }),
  p({ slug: 'touch-cortaunas', name: 'Cortaúñas Touch Super', brandSlug: 'merheje', lineSlug: 'touch-super', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Cortaúñas con mango recubierto de goma.', features: ['Mango de goma', 'Punta en acero', 'Esterilizable (máx. 125 °C)'], packaging: 'Blíster · cajas de 3 docenas', variants: [v('Amarillo / violeta', '20010169', C.amarillo), v('Verde / pink', '20010172', C.verde), v('Violeta / naranja', '20010171', C.violeta), v('Surtido', '20050066', C.mix)], source: `${CAT}, p. 13` }),
  p({ slug: 'touch-conjunto', name: 'Conjunto Touch Super alicate + cortaúñas', brandSlug: 'merheje', lineSlug: 'touch-super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + cortaúñas de la línea Touch Super.', features: ['2 piezas', 'Mango de goma'], packaging: 'Blíster · cajas de 1 docena', variants: [v('Amarillo / violeta', '20010191', C.amarillo), v('Verde / pink', '20010193', C.verde), v('Violeta / naranja', '20010192', C.violeta), v('Surtido', '20050072', C.mix)], source: `${CAT}, p. 13` }),

  // ───────── Merheje Pro
  p({ slug: 'pro-alicate-cuticulas', name: 'Alicate para cutículas Pro C01', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'Alicate de acero inoxidable con enfoque en el uso profesional.', features: ['Afilado de fábrica', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo C01', '20010225')], isFeatured: true, source: `${CAT}, p. 14` }),
  p({ slug: 'pro-alicate-cuticulas-mango-largo', name: 'Alicate para cutículas con mango largo Pro C02', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'Alicate profesional para cutículas con mango largo.', features: ['Mango largo', 'Afilado de fábrica', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo C02', '20010229')], source: `${CAT}, p. 14` }),
  p({ slug: 'pro-alicate-unas', name: 'Alicate para uñas Pro U01', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'alicates-unas', type: 'Alicate', description: 'Alicate profesional para uñas en acero inoxidable.', features: ['Afilado de fábrica', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo U01', '20010159')], source: `${CAT}, p. 14` }),
  p({ slug: 'pro-alicate-unas-encarnadas', name: 'Alicate para uñas encarnadas Pro U02', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'alicates-unas', type: 'Alicate', description: 'Alicate profesional de punta fina para uñas encarnadas.', features: ['Afilado de fábrica', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo U02', '20010230')], source: `${CAT}, p. 15` }),
  p({ slug: 'pro-palito-unas', name: 'Palito para uñas Pro U03', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'espatulas-palitos', type: 'Palito', description: 'Palito de acero inoxidable para uñas.', features: ['Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo U03', '20010152')], source: `${CAT}, p. 15` }),
  p({ slug: 'pro-espatula-cuticulas', name: 'Espátula para cutículas Pro C03', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'espatulas-palitos', type: 'Espátula', description: 'Espátula de acero inoxidable con dos puntas: una para empujar y otra para raspar la cutícula.', features: ['Dos puntas', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo C03', '20010153')], source: `${CAT}, p. 15` }),
  p({ slug: 'pro-pinza-diagonal', name: 'Pinza anatómica punta diagonal Pro S04', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'pinzas', type: 'Pinza', description: 'Lanzamiento de la línea Pro: pinza depiladora de formato anatómico, en acero inoxidable, con punta diagonal.', features: ['Punta diagonal', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo S04', '20010249')], source: `${CAT}, p. 15` }),
  p({ slug: 'pro-pinza-diagonal-dorada', name: 'Pinza depiladora punta diagonal Pro S01', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'pinzas', type: 'Pinza', description: 'Pinza depiladora de acero inoxidable con punta diagonal en terminación dorada.', features: ['Punta diagonal', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox / dorada · modelo S01', '03010034')], isFeatured: true, source: `${CAT}, p. 16` }),
  p({ slug: 'pro-pinza-recta', name: 'Pinza depiladora punta recta Pro S02', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'pinzas', type: 'Pinza', description: 'Pinza depiladora de acero inoxidable con punta recta.', features: ['Punta recta', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo S02', '03010035')], source: `${CAT}, p. 16` }),
  p({ slug: 'pro-pinza-fina', name: 'Pinza depiladora punta fina Pro S03', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'pinzas', type: 'Pinza', description: 'Pinza depiladora de acero inoxidable con punta fina.', features: ['Punta fina', 'Acero inoxidable', 'Esterilizable (máx. 170 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Inox · modelo S03', '50050148')], source: `${CAT}, p. 16` }),
  p({ slug: 'pro-conjunto-pinzas', name: 'Kit 2 pinzas Pro S05 (punta recta + punta diagonal)', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Dos pinzas depiladoras profesionales: punta recta y punta diagonal.', features: ['2 pinzas'], packaging: 'Blíster · caja de ½ docena', variants: [v('Inox · modelo S05', '03010043')], source: `${CAT}, p. 16` }),
  p({ slug: 'pro-alicate-cuticulas-pinza-inox', name: 'Alicate para cutículas Pro + pinza inox', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Lanzamiento del catálogo 2024-25: alicate para cutículas y pinza de acero inoxidable de la línea Pro.', features: ['Alicate + pinza', 'Acero inoxidable'], packaging: 'Blíster · caja de 1 docena', variants: [v('Inox', '20010250')], isNew: true, source: `${CAT}, p. 4 (Lanzamientos)` }),
  p({ slug: 'pro-kit-k01', name: 'Conjunto Pro K01 alicate + espátula', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + espátula, en acero inoxidable.', features: ['Acero inoxidable', 'Esterilizable (máx. 170 °C)'], packaging: 'Blíster · caja de 1 docena', variants: [v('Modelo K01', '20010243')], source: `${CAT}, p. 17` }),
  p({ slug: 'pro-kit-k02', name: 'Conjunto Pro K02 alicate + pinza', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + pinza, en acero inoxidable.', features: ['Acero inoxidable', 'Esterilizable (máx. 170 °C)'], packaging: 'Blíster · caja de 1 docena', variants: [v('Modelo K02', '20010244')], source: `${CAT}, p. 17` }),
  p({ slug: 'pro-kit-k03', name: 'Conjunto Pro K03 alicate para uñas + lima', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para uñas + lima.', features: ['Acero inoxidable', 'Esterilizable (máx. 170 °C)'], packaging: 'Blíster · caja de 1 docena', variants: [v('Modelo K03', '20010245')], source: `${CAT}, p. 17` }),
  p({ slug: 'pro-kit-k04', name: 'Conjunto Pro K04 alicate + lima + palito + espátula', brandSlug: 'merheje', lineSlug: 'pro', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + lima + palito + espátula.', features: ['4 piezas', 'Acero inoxidable (excepto la lima)', 'Esterilizable (máx. 170 °C)'], packaging: 'Blíster · caja de 1 docena', variants: [v('Modelo K04', '20010247')], isFeatured: true, source: `${CAT}, p. 17` }),

  // ───────── Merheje Teens Super
  p({ slug: 'teens-alicate-cuticulas', name: 'Alicate para cutículas Teens Super', brandSlug: 'merheje', lineSlug: 'teens-super', categorySlug: 'alicates-cuticulas', type: 'Alicate', description: 'Alicate de colores vibrantes desarrollado para el público joven.', features: ['Afilado de fábrica', 'Punta en acero inoxidable', 'Esterilizable (máx. 125 °C)'], packaging: 'Blíster · cajas de 3 o 6 docenas', variants: [v('Pink', '02010025', C.pink), v('Verde', '02010026', C.verde), v('Azul', '02010027', C.azul), v('Violeta', '02010029', C.violeta), v('Surtido', '50050130', C.mix)], isFeatured: true, source: `${CAT}, p. 18` }),
  p({ slug: 'teens-conjunto-alicate-espatula', name: 'Conjunto Teens Super alicate + espátula', brandSlug: 'merheje', lineSlug: 'teens-super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + espátula para cutículas.', features: ['2 piezas'], packaging: 'Blíster · cajas de 1 o 6 docenas', variants: [v('Pink', '02010049', C.pink), v('Verde', '02010050', C.verde), v('Azul', '02010051', C.azul), v('Violeta', '02010053', C.violeta), v('Surtido', '50050166', C.mix)], source: `${CAT}, p. 18` }),
  p({ slug: 'teens-conjunto-alicate-cortaunas', name: 'Conjunto Teens Super alicate + cortaúñas', brandSlug: 'merheje', lineSlug: 'teens-super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + cortaúñas.', features: ['2 piezas'], packaging: 'Blíster · cajas de ½ o 5 docenas', variants: [v('Pink', '02010066', C.pink), v('Violeta', '02010067', C.violeta), v('Surtido', '50050179', C.mix)], source: `${CAT}, p. 18` }),
  p({ slug: 'teens-conjunto-plus', name: 'Conjunto Teens Plus', brandSlug: 'merheje', lineSlug: 'teens-super', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Alicate para cutículas + espátula para cutículas + cortaúñas + pinza depiladora.', features: ['4 piezas'], packaging: 'Blíster · caja de 1 docena', variants: [v('Pink', '06010026', C.pink), v('Violeta', '06010027', C.violeta), v('Surtido', '50050165', C.mix)], source: `${CAT}, p. 18` }),

  // ───────── Unhex: Merheje Unhex (los más vendidos)
  p({ slug: 'unhex-cortaunas-cadena', name: 'Cortaúñas Unhex con cadena', brandSlug: 'unhex', lineSlug: 'merheje-unhex', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Parte de la selección Merheje Unhex, los productos más vendidos de la marca según el catálogo oficial. Cortaúñas de acero con lima, para manos (con cadena) o para pies.', features: ['Acero', 'Con lima', 'Tradición Unhex desde 1950'], materials: 'Acero', packaging: 'Individual o en tarjetas de 6 y 12 unidades', variants: [v('Manos c/ cadena · individual', '01010003'), v('Manos c/ cadena · tarjeta 12 un.', '01010037'), v('Pies · individual', '01010004'), v('Pies · tarjeta 6 un.', '01010036'), v('Conjunto 2 cortaúñas', '01010035')], isBestSeller: true, isFeatured: true, source: `${CAT}, p. 19 (Merheje Unhex: los más vendidos)` }),
  p({ slug: 'unhex-cortaunas-lateral', name: 'Cortaúñas lateral Unhex', brandSlug: 'unhex', lineSlug: 'merheje-unhex', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Cortaúñas lateral de acero, parte de la selección de los más vendidos de Unhex según el catálogo oficial.', features: ['Acero', 'Corte lateral'], materials: 'Acero', packaging: 'Blíster · caja de 1 docena', variants: [v('Acero', '01010038')], isBestSeller: true, source: `${CAT}, p. 19 (Merheje Unhex: los más vendidos)` }),
  p({ slug: 'unhex-tijera-nariz-oido-bigote', name: 'Tijera para nariz, oído y bigote 3 ½" Unhex', brandSlug: 'unhex', lineSlug: 'merheje-unhex', categorySlug: 'tijeras', type: 'Tijera', description: 'Tijera de acero inoxidable de 3 ½" con puntas redondeadas para nariz, oído y bigote. Parte de la selección de los más vendidos de Unhex.', features: ['Acero inoxidable', 'Puntas redondeadas'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Acero inoxidable', '04010041')], isBestSeller: true, source: `${CAT}, p. 20 (Merheje Unhex: los más vendidos)` }),
  p({ slug: 'unhex-cortaunas-bebes', name: 'Cortaúñas para bebés Unhex Baby & Kids', brandSlug: 'unhex', lineSlug: 'baby-kids', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Cortaúñas para bebés en colores surtidos, parte de la selección de los más vendidos de Unhex.', features: ['Tamaño para bebés', 'Colores surtidos', 'Empaques con diseños gatita e hipopótamo (presentación 2023)'], packaging: 'Blíster · caja de 1 docena', variants: [v('Surtido', '01010040')], isBestSeller: true, source: `${CAT}, p. 20 (Merheje Unhex: los más vendidos)` }),

  // ───────── Unhex: productos con categoría
  p({ slug: 'unhex-cortaunas-clasico', name: 'Cortaúñas Unhex sin cadena', brandSlug: 'unhex', lineSlug: 'unhex', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'El cortaúñas clásico de Unhex, la línea que se volvió sinónimo de categoría en Brasil. Disponible en embalaje individual y en exhibidores para el punto de venta.', features: ['Acero', 'Exhibidores para punto de venta'], materials: 'Acero', packaging: 'Individual · disco de 12 · mini disco de 6 · pote de 72 · pote de 24', variants: [v('Embalaje individual', '01010016'), v('Pote 72 un.', '01010018'), v('Pote 24 un.', '01010031')], isFeatured: true, source: `${CAT}, p. 20 (Unhex: productos con categoría)` }),
  p({ slug: 'unhex-tijera-anatomica', name: 'Tijera anatómica para uñas 3 ⅝" Unhex', brandSlug: 'unhex', lineSlug: 'unhex', categorySlug: 'tijeras', type: 'Tijera', description: 'Tijera anatómica de acero inoxidable de 3 ⅝", con punta recta o curvada.', features: ['Acero inoxidable', 'Diseño anatómico'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Punta recta', '04010032'), v('Punta curvada', '04010033')], source: `${CAT}, p. 21` }),

  // ───────── Unhex Baby & Kids
  p({ slug: 'baby-cortaunas-fauna', name: 'Cortaúñas Unhex Baby & Kids fauna brasileña', brandSlug: 'unhex', lineSlug: 'baby-kids', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Cortaúñas de formato innovador inspirado en la fauna brasileña (capibara, mono y jaguar), con palanca con agarre y 3 posiciones de corte. Más seguridad para tu bebé.', features: ['Formato innovador', 'Inspirado en la fauna brasileña', 'Palanca con agarre', '3 posiciones de corte (325°, 0°, 35°)', 'Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Surtido (capibara, mono, jaguar)', '50050210')], isNew: true, isFeatured: true, source: `${CAT}, p. 22` }),
  p({ slug: 'baby-tijera-unas', name: 'Tijera para uñas Unhex Baby & Kids', brandSlug: 'unhex', lineSlug: 'baby-kids', categorySlug: 'tijeras', type: 'Tijera', description: 'Tijera para uñas de bebé con puntas redondeadas, en azul y rosa.', features: ['Puntas redondeadas', 'Tamaño para bebés', 'Acero', 'Empaques gatita e hipopótamo (presentación 2023)'], packaging: 'Blíster · caja de 1 docena', variants: [v('Surtido azul / rosa', '50050154')], source: `${CAT}, p. 21` }),
  p({ slug: 'baby-conjunto-cortaunas-tijera', name: 'Conjunto Unhex Baby & Kids cortaúñas + tijera', brandSlug: 'unhex', lineSlug: 'baby-kids', categorySlug: 'conjuntos', type: 'Conjunto', description: 'Cortaúñas + tijera para bebés.', features: ['2 piezas'], packaging: 'Blíster · caja de 1 docena', variants: [v('Azul', '04010036', C.azul), v('Rosado', '04010035', C.rosado), v('Surtido', '50050170', C.mix)], source: `${CAT}, p. 21` }),

  // ───────── Unhex Sport
  p({ slug: 'sport-estuche-01', name: 'Estuche Unhex Sport 01', brandSlug: 'unhex', lineSlug: 'sport', categorySlug: 'estuches', type: 'Estuche', description: 'Estuche + cortaúñas pequeño + cortaúñas grande + mosquetón. Higiénico y compacto, para llevar en la mochila, la cartera o la maleta.', features: ['Incluye 2 cortaúñas', 'Mosquetón', 'Protege de la suciedad'], packaging: 'Blíster · caja de ½ docena', variants: [v('Negro / amarillo', '01020002', C.amarillo), v('Negro / rojo', '01020003', C.rojo), v('Negro / naranja', '01020004', C.naranja), v('Negro / verde limón', '01020005', C.verdeLimon), v('Surtido', '50020001', C.mix)], isFeatured: true, source: `${CAT}, p. 23` }),
  p({ slug: 'sport-estuche-02', name: 'Estuche Unhex Sport 02', brandSlug: 'unhex', lineSlug: 'sport', categorySlug: 'estuches', type: 'Estuche', description: 'Estuche + cortaúñas pequeño + mosquetón.', features: ['Incluye cortaúñas pequeño', 'Mosquetón', 'Compacto'], packaging: 'Blíster · caja de ½ docena', variants: [v('Negro / amarillo', '01020007', C.amarillo), v('Negro / rojo', '01020008', C.rojo), v('Negro / naranja', '01020009', C.naranja), v('Negro / verde limón', '01020010', C.verdeLimon), v('Surtido', '50020003', C.mix)], source: `${CAT}, p. 23` }),

  // ───────── Unhex Línea X
  p({ slug: 'x70-alicate-unas', name: 'Alicate para uñas Unhex X·70', brandSlug: 'unhex', lineSlug: 'x70', categorySlug: 'alicates-unas', type: 'Alicate', description: 'Alicate con ergonomía Ergo Max: ergonomía, comodidad y control, con cabo con agarre.', features: ['Ergo Max', 'Cabo con agarre', 'Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Verde limón', '01010047', C.verdeLimon), v('Amarillo', '01010048', C.amarillo), v('Naranja', '01010049', C.naranja), v('Verde', '01010050', C.verde), v('Surtido', '50050206', C.mix)], isFeatured: true, source: `${CAT}, p. 24` }),
  p({ slug: 'x70-cortaunas', name: 'Cortaúñas Unhex X·70', brandSlug: 'unhex', lineSlug: 'x70', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Cortaúñas con ergonomía Ergo Max y cabo con agarre.', features: ['Ergo Max', 'Cabo con agarre', 'Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Verde limón', '01010053', C.verdeLimon), v('Amarillo', '01010054', C.amarillo), v('Naranja', '01010055', C.naranja), v('Verde', '01010056', C.verde), v('Surtido', '50050207', C.mix)], source: `${CAT}, p. 24` }),
  p({ slug: 'x120-alicate-unas', name: 'Alicate para uñas Unhex X·120 Premium', brandSlug: 'unhex', lineSlug: 'x120', categorySlug: 'alicates-unas', type: 'Alicate', description: 'Alicate premium con materiales exclusivos X·Poly y mix de materiales premium.', features: ['X·Poly: materiales exclusivos', 'Mix de materiales premium', 'Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: 'X·Poly · acero inoxidable', packaging: 'Blíster · caja de 1 docena', variants: [v('Rojo', '01010059', C.rojo), v('Azul', '01010060', C.azul), v('Surtido', '50050208', C.mix)], isFeatured: true, source: `${CAT}, p. 25` }),
  p({ slug: 'x120-cortaunas', name: 'Cortaúñas Unhex X·120 Premium', brandSlug: 'unhex', lineSlug: 'x120', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Cortaúñas premium con materiales exclusivos X·Poly.', features: ['X·Poly: materiales exclusivos', 'Mix de materiales premium', 'Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: 'X·Poly · acero inoxidable', packaging: 'Blíster · caja de 1 docena', variants: [v('Rojo', '01010065', C.rojo), v('Azul', '01010066', C.azul), v('Surtido', '50050209', C.mix)], source: `${CAT}, p. 25` }),
  p({ slug: 'x10-alicate-unas', name: 'Alicate para uñas Unhex X·10', brandSlug: 'unhex', lineSlug: 'x10', categorySlug: 'alicates-unas', type: 'Alicate', description: 'Alicate con resorte interior X·Spring.', features: ['X·Spring: resorte interior', 'Mango texturizado', 'Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Negro', '01010074', C.negro)], source: `${CAT}, p. 26` }),
  p({ slug: 'x10-cortaunas', name: 'Cortaúñas Unhex X·10', brandSlug: 'unhex', lineSlug: 'x10', categorySlug: 'cortaunas', type: 'Cortaúñas', description: 'Cortaúñas de formato innovador con 3 posiciones de corte.', features: ['Formato innovador', '3 posiciones de corte (325°, 0°, 35°)', 'Acero inoxidable', 'Esterilizable (máx. 125 °C)'], materials: INOX, packaging: 'Blíster · caja de 1 docena', variants: [v('Negro', '01010075', C.negro)], source: `${CAT}, p. 26` }),

  // ───────── Curvex
  p({ slug: 'curvex-modelador-pestanas', name: 'Modelador de pestañas Curvex', brandSlug: 'curvex', lineSlug: 'curvex', categorySlug: 'pestanas', type: 'Modelador', description: 'Modelador de pestañas con repuesto gratis, en empaque de estilo retro-moderno.', features: ['Repuesto incluido', 'Mango negro o rosa'], packaging: 'Blíster · caja de 1 docena', variants: [v('Pink', '50050160', C.pink), v('Negro', '50050161', C.negro)], isFeatured: true, source: `${CAT}, p. 27` }),
  p({ slug: 'curvex-pestanas-postizas', name: 'Pestañas postizas Curvex', brandSlug: 'curvex', lineSlug: 'curvex', categorySlug: 'pestanas', type: 'Pestañas', description: 'Pestañas postizas en cinco modelos. Vienen en un estuche exclusivo para conservarlas después de su uso.', features: ['Estuche exclusivo', '5 modelos'], packaging: 'Estuche · caja de ½ docena', variants: [v('Largos', '50050155'), v('Cortos', '50050156'), v('Llenos', '50050157'), v('Delgados', '50050158'), v('Volumen', '50050159')], source: `${CAT}, p. 27` }),

];

export const news: NewsItem[] = [
  {
    slug: 'lanzamientos-merheje-catalogo-2024-25',
    title: 'Lanzamientos Merheje: alicate para uñas Super y nuevos conjuntos',
    date: '2024-12-01',
    excerpt: 'El catálogo 2024-25 presenta el alicate para uñas Merheje Super en cuatro colores y nuevos conjuntos de las líneas Super y Pro.',
    body: [
      'La sección de lanzamientos del catálogo 2024-25 presenta el alicate para uñas de la línea Super, en rosado, amarillo, naranja y verde, con corte de acero inoxidable y esterilizable hasta 125 °C.',
      'Se suman tres conjuntos: alicate para cutículas Super + lija + palillo, alicate para cutículas Super + pinza, y alicate para cutículas Pro + pinza inox.',
    ],
    image: '/products/super-alicate-unas.webp',
    brandSlug: 'merheje',
    source: `${CAT}, p. 4`,
    published: true,
  },
  {
    slug: 'unhex-baby-kids-fauna',
    title: 'Unhex Baby & Kids: cortaúñas inspirados en la fauna',
    date: '2024-12-01',
    excerpt: 'Un formato innovador con 3 posiciones de corte y palanca con agarre, inspirado en el capibara, el mono y el jaguar.',
    body: [
      'La línea Unhex Baby & Kids incorpora un cortaúñas de formato innovador, inspirado en la fauna brasileña, con palanca con agarre y tres posiciones de corte.',
      'Está fabricado en acero inoxidable y es esterilizable hasta 125 °C. Se presenta en surtido de capibara, mono y jaguar.',
    ],
    image: '/products/baby-cortaunas-fauna.webp',
    brandSlug: 'unhex',
    source: `${CAT}, p. 22`,
    published: true,
  },
  {
    slug: 'unhex-x70-x10',
    title: 'Unhex X-70 y X-10: alicates y cortaúñas',
    date: '2024-12-01',
    excerpt: 'X-70 con ergonomía Ergo Max y X-10 con resorte interior y cortaúñas de 3 posiciones de corte.',
    body: [
      'Unhex X-70 incorpora ergonomía Ergo Max: ergonomía, comodidad y control, con mango con agarre.',
      'Unhex X-10 suma un alicate con mango texturizado y resorte interior, y un cortaúñas de formato innovador con 3 posiciones de corte.',
    ],
    image: '/products/x70-alicate-unas.webp',
    brandSlug: 'unhex',
    source: `${CAT}, pp. 24 y 26 · ${PRES}, diap. 7-10`,
    published: true,
  },
];

export const milestones: Milestone[] = [
  { id: 'm1950', year: '1950', title: 'Producción artesanal de pinzas', text: 'Merheje comienza con la producción artesanal de pinzas depiladoras en la casa de la familia Merheje.', image: '/history/1950.webp', source: `${PRES}, diap. 3`, sort: 1 },
  { id: 'm1981', year: '1981', title: 'Primera fábrica planificada', text: 'La empresa construye su primera fábrica planificada, en Diadema, y aumenta su número de empleados y su inversión en tecnología.', image: '/history/1981.webp', source: `${PRES}, diap. 3`, sort: 2 },
  { id: 'm1993', year: '1993', title: 'Tamboré, Barueri', text: 'Merheje se traslada a Tamboré, en Barueri, a una planta de 4.200 m² con nuevas líneas de producción, tecnología y moldes propios.', image: '/history/1993.webp', source: `${PRES}, diap. 3`, sort: 3 },
  { id: 'mlatam', year: 'América Latina', title: 'Presencia internacional', text: 'Además de estar presente en todo Brasil, Merheje llega a casi todos los países de América Latina.', image: '/history/presencia-latam.webp', source: `${PRES}, diap. 4`, sort: 4 },
  { id: 'm75', year: 'Hoy', title: 'Más de 75 años innovando', text: 'Innovación, calidad y cuidado personal desde 1950, con las marcas Merheje, Unhex y Curvex.', image: '/brand/75-anos.webp', source: 'Panel oficial "75 años" · Logos oficiales', sort: 5 },
];

export const distributors: Distributor[] = [
  { id: 'd-ar', name: 'Grupo Monjes S.R.L. · Merheje Argentina', country: 'Argentina', region: 'Ciudad Autónoma de Buenos Aires', kind: 'Representante comercial', phone: '+54 11 3509-0004', email: 'grupomonjessrl@gmail.com', website: 'https://www.merheje.com.ar', verified: true },
];

export const catalogs: CatalogFile[] = [];
