import type { ReactNode } from 'react';
import Link from 'next/link';
import JsonLd from './JsonLd';
import { abs } from '@/lib/site';

export type Crumb = { name: string; href: string };

export default function PageHero({ eyebrow, title, intro, crumbs, children, tone = 'cream' }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; crumbs: Crumb[]; children?: ReactNode; tone?: 'cream' | 'plum' }) {
  const all = [{ name: 'Inicio', href: '/' }, ...crumbs];
  const dark = tone === 'plum';
  return (
    <section className={dark ? 'bg-plum text-white' : 'bg-cream'}>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })) }} />
      <div className="container-x pb-12 pt-8 md:pb-16 md:pt-12">
        <nav aria-label="Ruta de navegación" className={`text-xs ${dark ? 'text-white/60' : 'text-muted'}`}>
          <ol className="flex flex-wrap items-center gap-1.5">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i < all.length - 1 ? <Link href={c.href} className="hover:underline">{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                {i < all.length - 1 && <span aria-hidden>/</span>}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className={`eyebrow mt-8 ${dark ? 'text-white/60' : 'text-magenta'}`}>{eyebrow}</p>}
        <h1 className="font-display mt-3 max-w-4xl text-[2.4rem] font-medium leading-[1.02] md:text-6xl">{title}</h1>
        {intro && <div className={`mt-5 max-w-2xl text-[1.05rem] leading-relaxed ${dark ? 'text-white/75' : 'text-muted'}`}>{intro}</div>}
        {children}
      </div>
    </section>
  );
}
