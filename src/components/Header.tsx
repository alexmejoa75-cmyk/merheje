'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import BrandLogo from './BrandLogo';
import type { Brand } from '@/data/types';

type NavBrand = Pick<Brand, 'slug' | 'name' | 'tagline' | 'logo' | 'colors'>;

const NAV = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/marcas', label: 'Nuestras marcas', dropdown: true },
  { href: '/productos', label: 'Productos' },
  { href: '/best-sellers', label: 'Best Sellers' },
  { href: '/novedades', label: 'Novedades' },
  { href: '/donde-comprar', label: 'Dónde comprar' },
  { href: '/distribuidores', label: 'Distribuidores' },
  { href: '/contacto', label: 'Contacto' },
];

const merhejeLogo = { name: 'Merheje', logo: '/brand/merheje.svg', colors: { primary: '#481F6D', accent: '', soft: '', ink: '' } };

export default function Header({ brands }: { brands: NavBrand[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ddRef = useRef<HTMLLIElement>(null);

  // Cierra menús al cambiar de página (ajuste de estado durante el render, sin efecto).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setDd(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDd(false);
        setOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDd(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled || open ? 'border-line bg-white' : 'border-transparent bg-cream'}`}>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Saltar al contenido
      </a>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Merheje, inicio" className="shrink-0">
          <BrandLogo brand={merhejeLogo} className="h-7 md:h-[30px]" />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-0.5 whitespace-nowrap text-[0.92rem] font-medium">
            {NAV.map((item) =>
              item.dropdown ? (
                <li key={item.href} className="relative" ref={ddRef} onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
                  <button
                    type="button"
                    aria-expanded={dd}
                    aria-controls="menu-marcas"
                    onClick={(e) => setDd((v) => (e.detail === 0 ? !v : true))}
                    className={`flex items-center gap-1 rounded-full px-3 py-2 transition-colors hover:text-plum ${isActive(item.href) ? 'text-plum' : ''}`}
                  >
                    {item.label}
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform ${dd ? 'rotate-180' : ''}`}>
                      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                  <div
                    id="menu-marcas"
                    className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-all duration-300 ${dd ? 'visible opacity-100' : 'invisible -translate-y-1 opacity-0'}`}
                  >
                    <div className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-white p-3 shadow-[0_30px_60px_-30px_rgba(40,10,60,.35)]">
                      {brands.map((b) => (
                        <Link key={b.slug} href={`/marcas/${b.slug}`} className="group flex flex-col gap-2 rounded-xl p-4 transition-colors hover:bg-lilac">
                          <BrandLogo brand={b} className="h-6" />
                          <span className="text-[0.82rem] leading-snug text-muted">{b.tagline}</span>
                        </Link>
                      ))}
                      <Link href="/marcas" className="col-span-2 rounded-xl px-4 py-3 text-sm font-semibold text-plum hover:bg-lilac">
                        Ver todas las marcas →
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`rounded-full px-3 py-2 transition-colors hover:text-plum ${isActive(item.href) ? 'text-plum' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/distribuidores#solicitud" className="btn btn-primary hidden whitespace-nowrap !px-5 !py-2.5 text-sm lg:inline-flex xl:hidden min-[1440px]:inline-flex">
            Contacto comercial
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white xl:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 top-1.5 h-[1.5px] w-5 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>

      <div id="menu-movil" data-lenis-prevent className={`fixed inset-x-0 top-[72px] bottom-0 overflow-y-auto bg-white transition-all duration-300 xl:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
        <nav aria-label="Menú móvil" className="container-x py-6">
          <ul className="divide-y divide-line">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex items-center justify-between py-4 font-display text-2xl">
                  {item.label}
                  <span aria-hidden className="text-muted">→</span>
                </Link>
                {item.dropdown && (
                  <ul className="mb-4 grid grid-cols-2 gap-2">
                    {brands.map((b) => (
                      <li key={b.slug}>
                        <Link href={`/marcas/${b.slug}`} className="flex h-16 items-center justify-center rounded-xl border border-line bg-cream px-3">
                          <BrandLogo brand={b} className="h-5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <Link href="/distribuidores#solicitud" className="btn btn-primary mt-6 w-full">
            Contacto comercial
          </Link>
        </nav>
      </div>
    </header>
  );
}
