'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import SplitText from '../reactbits/SplitText';
import Magnet from '../reactbits/Magnet';

export type HeroSlide = { line: string; tagline: string; color: string; model: string; products: string; href: string };

export default function HeroCampaign({ slides, years }: { slides: HeroSlide[]; years: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), 5200);
    return () => clearTimeout(t);
  }, [i, paused, slides.length]);

  useEffect(() => {
    if (!stage.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-hero-model]', { scale: 1.06, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 1.4, ease: 'power3.out' });
      gsap.fromTo('[data-hero-product]', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, delay: 0.25, ease: 'power3.out' });
    }, stage);
    return () => ctx.revert();
  }, [i]);

  const s = slides[i];

  return (
    <section className="relative overflow-hidden" aria-label="Presentación">
      <div className="container-x grid items-center gap-10 pb-16 pt-10 md:pt-14 lg:grid-cols-12 lg:gap-6 lg:pb-24">
        <div className="lg:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/merheje-1950.svg" alt="Merheje 1950" className="h-9 w-auto md:h-11" />
          <p className="eyebrow mt-5 text-plum">Merheje Argentina · {years} de trayectoria</p>
          <SplitText
            tag="h1"
            text="Precisión para el cuidado de cada día."
            className="font-display mt-5 text-[2.6rem] font-medium leading-[1.02] text-ink sm:text-6xl xl:text-[4.6rem]"
            splitType="words"
            effect="rise"
            trigger="load"
            delay={60}
            textAlign="left"
          />
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-muted">
            Merheje crea, innova y fabrica accesorios para el cuidado personal: alicates, cortaúñas, pinzas, tijeras y pulidores para
            hombres y mujeres, bebés, adolescentes y adultos. Merheje, Unhex y Curvex: <em className="not-italic text-ink">innovación, calidad y cuidado personal desde 1950.</em>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnet padding={40} magnetStrength={4}>
              <Link href="/marcas" className="btn btn-primary">Descubrí nuestras marcas</Link>
            </Magnet>
            <Link href="/productos" className="btn btn-ghost">Ver el catálogo digital</Link>
          </div>
          <Link href="/distribuidores#solicitud" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-plum underline decoration-plum/30 underline-offset-4 hover:decoration-plum">
            Contacto comercial para comercios y distribuidores →
          </Link>
        </div>

        <div className="relative lg:col-span-7" ref={stage} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[6/5]" style={{ backgroundColor: s.color }}>
            <div className="absolute inset-y-0 right-0 w-[68%]" data-hero-model key={`m-${i}`}>
              <Image src={s.model} alt={`Campaña ${s.line}`} fill priority={i === 0} sizes="(min-width:1024px) 40vw, 70vw" className="object-cover object-top" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/0 via-black/0 to-black/0" />
            <div className="absolute bottom-4 left-4 w-[62%] max-w-[420px] rounded-[20px] bg-white/90 p-3 backdrop-blur-sm sm:bottom-6 sm:left-6" data-hero-product key={`p-${i}`}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px]">
                <Image src={s.products} alt={`Productos ${s.line}`} fill sizes="(min-width:1024px) 26vw, 60vw" className="object-cover" />
              </div>
              <div className="flex items-end justify-between gap-3 px-1 pb-1 pt-3">
                <div>
                  <p className="font-display text-lg font-medium leading-tight">{s.line}</p>
                  <p className="text-xs text-muted">{s.tagline}</p>
                </div>
                <Link href={s.href} className="shrink-0 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-white">Ver línea</Link>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-xs text-muted" aria-live="polite">{String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} · Campañas oficiales Merheje</p>
            <div className="flex gap-1.5" role="tablist" aria-label="Campañas">
              {slides.map((sl, k) => (
                <button
                  key={sl.line}
                  role="tab"
                  aria-selected={k === i}
                  aria-label={sl.line}
                  onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? 'w-10 bg-plum' : 'w-5 bg-plum/20 hover:bg-plum/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
