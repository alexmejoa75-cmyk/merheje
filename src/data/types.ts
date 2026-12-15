export type Socials = {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  linkedin?: string;
  youtube?: string;
  x?: string;
};

export type Brand = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  story: string[];
  audience: string;
  differentiators: string[];
  colors: { primary: string; accent: string; soft: string; ink: string };
  logo: string | null; // ruta a logo oficial (SVG/imagen) o null si no hay archivo autorizado
  heroImage: string;
  website?: string;
  email?: string;
  whatsapp?: string;
  socials: Socials;
  sort: number;
  published: boolean;
};

export type Line = {
  slug: string;
  brandSlug: string;
  name: string;
  tagline: string;
  description: string;
  color: string;
  logo?: string;
  image?: string;
  sort: number;
};

export type Category = { slug: string; name: string; sort: number };

export type Variant = { label: string; code: string; color?: string };

export type Product = {
  slug: string;
  name: string;
  brandSlug: string;
  lineSlug: string;
  categorySlug: string;
  type: string;
  description: string;
  features: string[];
  materials?: string;
  packaging?: string;
  variants: Variant[];
  images: string[];
  isNew: boolean;
  isFeatured: boolean;
  isBestSeller: boolean;
  market: string; // dónde está confirmado el producto
  source: string; // fuente oficial del dato
  sort: number;
  published: boolean;
};

export type NewsItem = {
  slug: string;
  title: string;
  date: string; // ISO
  excerpt: string;
  body: string[];
  image: string;
  brandSlug?: string;
  source: string;
  published: boolean;
};

export type Milestone = {
  id: string;
  year: string;
  title: string;
  text: string;
  image?: string;
  source: string;
  sort: number;
};

export type Distributor = {
  id: string;
  name: string;
  country: string;
  region?: string;
  kind: string;
  phone?: string;
  email?: string;
  website?: string;
  verified: boolean;
};

export type CatalogFile = {
  id: string;
  title: string;
  url: string;
  year: string;
  language: string;
  published: boolean;
};

export type SiteSettings = {
  companyName: string;
  legalName: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string; // vacío hasta que la empresa confirme un número de WhatsApp comercial
  salesEmail: string;
  distributorsEmail: string;
  socials: Socials;
  officialSite: string;
  yearsClaim: string;
  /** Representación comercial en Argentina (datos publicados en merheje.com.ar). */
  argentina: {
    company: string;
    city: string;
    phone: string;
    whatsapp: string;
    email: string;
    website: string;
    socials: Socials;
  };
};

export type Store = { id: string; zone: string; locality: string; address: string };
