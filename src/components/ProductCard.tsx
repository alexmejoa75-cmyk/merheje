import Image from 'next/image';
import Link from 'next/link';
import type { Product, Brand } from '@/data/types';

export default function ProductCard({ product, brand, lineName, priority = false, size = 'md' }: { product: Product; brand?: Brand; lineName?: string; priority?: boolean; size?: 'md' | 'lg' }) {
  const img = product.images[0];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(40,10,60,.45)]">
      <div className={`relative overflow-hidden bg-white ${size === 'lg' ? 'aspect-[4/3]' : 'aspect-square'}`}>
        {img && (
          <Image
            src={img}
            alt={`${product.name}${brand ? ` · ${brand.name}` : ''}`}
            fill
            sizes={size === 'lg' ? '(min-width:1024px) 40vw, 90vw' : '(min-width:1280px) 22vw, (min-width:768px) 30vw, 46vw'}
            priority={priority}
            className="object-contain p-5 transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
          />
        )}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isNew && <span className="rounded-full bg-magenta px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Lanzamiento</span>}
          {product.isBestSeller && <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Más vendido</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 border-t border-line p-4 md:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: brand?.colors.primary }}>
          {brand?.name}{lineName ? ` · ${lineName.replace(/^(Merheje|Unhex) /, '')}` : ''}
        </p>
        <h3 className="font-display text-[1.02rem] font-medium leading-snug">
          <Link href={`/productos/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        {product.variants[0] && <p className="mt-auto pt-2 text-xs text-muted">Ref. {product.variants[0].code}{product.variants.length > 1 ? ` · ${product.variants.length} variantes` : ''}</p>}
      </div>
    </article>
  );
}
