'use client';
import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import ProductCard from '../ProductCard';
import type { Brand, Category, Line, Product } from '@/data/types';

type Filters = { q: string; marca: string; categoria: string; linea: string; tipo: string; novedades: boolean; destacados: boolean };
const EMPTY: Filters = { q: '', marca: '', categoria: '', linea: '', tipo: '', novedades: false, destacados: false };

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function CatalogExplorer({ products, brands, lines, categories, lockBrand }: { products: Product[]; brands: Brand[]; lines: Line[]; categories: Category[]; lockBrand?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [f, setF] = useState<Filters>(() => ({
    q: params.get('q') ?? '',
    marca: lockBrand ?? params.get('marca') ?? '',
    categoria: params.get('categoria') ?? '',
    linea: params.get('linea') ?? '',
    tipo: params.get('tipo') ?? '',
    novedades: params.get('novedades') === '1',
    destacados: params.get('destacados') === '1',
  }));

  // Sincroniza los filtros con la URL (enlaces compartibles), sin agregar entradas al historial.
  useEffect(() => {
    const sp = new URLSearchParams();
    if (f.q) sp.set('q', f.q);
    if (f.marca && !lockBrand) sp.set('marca', f.marca);
    if (f.categoria) sp.set('categoria', f.categoria);
    if (f.linea) sp.set('linea', f.linea);
    if (f.tipo) sp.set('tipo', f.tipo);
    if (f.novedades) sp.set('novedades', '1');
    if (f.destacados) sp.set('destacados', '1');
    const qs = sp.toString();
    const t = setTimeout(() => router.replace(`${pathname}${qs ? `?${qs}` : ''}${lockBrand ? '#catalogo' : ''}`, { scroll: false }), 250);
    return () => clearTimeout(t);
  }, [f, pathname, router, lockBrand]);

  const brandMap = useMemo(() => Object.fromEntries(brands.map((b) => [b.slug, b])), [brands]);
  const lineMap = useMemo(() => Object.fromEntries(lines.map((l) => [l.slug, l.name])), [lines]);
  const catMap = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, c.name])), [categories]);

  const pool = lockBrand ? products.filter((p) => p.brandSlug === lockBrand) : products;
  const visibleLines = lines.filter((l) => pool.some((p) => p.lineSlug === l.slug) && (!f.marca || l.brandSlug === f.marca));
  const visibleCats = categories.filter((c) => pool.some((p) => p.categorySlug === c.slug));
  const types = [...new Set(pool.map((p) => p.type))].sort();

  const results = useMemo(() => {
    const q = norm(f.q.trim());
    return pool.filter((p) => {
      if (f.marca && p.brandSlug !== f.marca) return false;
      if (f.categoria && p.categorySlug !== f.categoria) return false;
      if (f.linea && p.lineSlug !== f.linea) return false;
      if (f.tipo && p.type !== f.tipo) return false;
      if (f.novedades && !p.isNew) return false;
      if (f.destacados && !(p.isFeatured || p.isBestSeller)) return false;
      if (q) {
        const hay = norm([p.name, p.description, p.type, brandMap[p.brandSlug]?.name, lineMap[p.lineSlug], catMap[p.categorySlug], ...p.features, ...p.variants.map((v) => `${v.label} ${v.code}`)].join(' '));
        return q.split(/\s+/).every((w) => hay.includes(w));
      }
      return true;
    });
  }, [pool, f, brandMap, lineMap, catMap]);

  const active = (Object.keys(EMPTY) as (keyof Filters)[]).filter((k) => (k === 'marca' && lockBrand ? false : !!f[k])).length;
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setF((s) => ({ ...s, [k]: v, ...(k === 'marca' ? { linea: '' } : {}) }));
  const clear = () => setF({ ...EMPTY, marca: lockBrand ?? '' });

  const [showFilters, setShowFilters] = useState(false);
  const sel = 'w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none focus:border-plum focus:ring-2 focus:ring-plum/20';

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside aria-label="Filtros del catálogo" className="lg:sticky lg:top-24 lg:self-start">
        <button type="button" onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters} aria-controls="panel-filtros" className="btn btn-ghost w-full lg:hidden">
          {showFilters ? 'Ocultar filtros' : 'Buscar y filtrar'}{active ? ` (${active})` : ''}
        </button>
        <div id="panel-filtros" className={`${showFilters ? 'flex' : 'hidden'} mt-3 flex-col gap-4 rounded-[22px] border border-line bg-white p-5 lg:mt-0 lg:flex`}>
          <div>
            <label htmlFor="cat-q" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Buscar</label>
            <input id="cat-q" type="search" value={f.q} onChange={(e) => set('q', e.target.value)} placeholder="Nombre, color o código" className={sel} />
          </div>
          {!lockBrand && (
            <div>
              <label htmlFor="cat-marca" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Marca</label>
              <select id="cat-marca" value={f.marca} onChange={(e) => set('marca', e.target.value)} className={sel}>
                <option value="">Todas</option>
                {brands.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="cat-cat" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Categoría</label>
            <select id="cat-cat" value={f.categoria} onChange={(e) => set('categoria', e.target.value)} className={sel}>
              <option value="">Todas</option>
              {visibleCats.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cat-linea" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Línea</label>
            <select id="cat-linea" value={f.linea} onChange={(e) => set('linea', e.target.value)} className={sel}>
              <option value="">Todas</option>
              {visibleLines.map((l) => <option key={l.slug} value={l.slug}>{l.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="cat-tipo" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Tipo de producto</label>
            <select id="cat-tipo" value={f.tipo} onChange={(e) => set('tipo', e.target.value)} className={sel}>
              <option value="">Todos</option>
              {types.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Mostrar solo</legend>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.novedades} onChange={(e) => set('novedades', e.target.checked)} className="h-4 w-4 accent-[#512d6d]" /> Novedades y lanzamientos</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.destacados} onChange={(e) => set('destacados', e.target.checked)} className="h-4 w-4 accent-[#512d6d]" /> Destacados y más vendidos</label>
          </fieldset>
          <button type="button" onClick={clear} disabled={!active} className="btn btn-ghost w-full disabled:opacity-40">Limpiar filtros{active ? ` (${active})` : ''}</button>
        </div>
      </aside>
      <div>
        <p className="mb-5 text-sm text-muted" aria-live="polite">
          <strong className="text-ink">{results.length}</strong> {results.length === 1 ? 'producto' : 'productos'}
          {results.length !== pool.length && <> de {pool.length}</>}
        </p>
        {results.length ? (
          <ul className="grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-3">
            {results.map((p) => (
              <li key={p.slug}><ProductCard product={p} brand={brandMap[p.brandSlug]} lineName={lineMap[p.lineSlug]} /></li>
            ))}
          </ul>
        ) : (
          <div className="rounded-[22px] border border-dashed border-line p-10 text-center">
            <p className="font-display text-xl">No encontramos productos con esos filtros.</p>
            <button type="button" onClick={clear} className="btn btn-primary mt-5">Limpiar filtros</button>
          </div>
        )}
      </div>
    </div>
  );
}
