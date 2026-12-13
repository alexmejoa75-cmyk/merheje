'use client';
import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import type { Brand, Line, Product } from '@/data/types';

export default function FeaturedTabs({ products, brands, lines, limit = 8 }: { products: Product[]; brands: Brand[]; lines: Line[]; limit?: number }) {
  const [tab, setTab] = useState<string>('all');
  const brandMap = useMemo(() => Object.fromEntries(brands.map((b) => [b.slug, b])), [brands]);
  const lineMap = useMemo(() => Object.fromEntries(lines.map((l) => [l.slug, l.name])), [lines]);
  const tabs = brands.filter((b) => products.some((p) => p.brandSlug === b.slug));
  const list = (tab === 'all' ? products : products.filter((p) => p.brandSlug === tab)).slice(0, limit);

  return (
    <div>
      <div role="tablist" aria-label="Filtrar por marca" className="no-scrollbar -mx-1 mb-8 flex gap-2 overflow-x-auto px-1">
        {[{ slug: 'all', name: 'Todas' }, ...tabs].map((t) => (
          <button
            key={t.slug}
            role="tab"
            aria-selected={tab === t.slug}
            onClick={() => setTab(t.slug)}
            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${tab === t.slug ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'}`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4" role="tabpanel">
        {list.map((p, k) => (
          <ProductCard key={p.slug} product={p} brand={brandMap[p.brandSlug]} lineName={lineMap[p.lineSlug]} size={k < 2 && tab === 'all' ? 'md' : 'md'} />
        ))}
      </div>
    </div>
  );
}
