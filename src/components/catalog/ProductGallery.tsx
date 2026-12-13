'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

export default function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState({ on: false, x: 50, y: 50 });
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => setI((v) => (v + d + images.length) % images.length), [images.length]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, go]);

  const src = images[i];
  return (
    <div>
      <div
        className="relative aspect-square cursor-zoom-in overflow-hidden rounded-[26px] border border-line bg-white"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setZoom({ on: true, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
        }}
        onMouseLeave={() => setZoom((z) => ({ ...z, on: false }))}
      >
        <Image
          src={src}
          alt={`${alt}${images.length > 1 ? ` (imagen ${i + 1} de ${images.length})` : ''}`}
          fill
          priority
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-contain p-8 transition-transform duration-200"
          style={{ transform: zoom.on ? 'scale(2)' : 'scale(1)', transformOrigin: `${zoom.x}% ${zoom.y}%` }}
        />
        <button type="button" onClick={() => setOpen(true)} className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5M11 8v6M8 11h6" /></svg>
          Ampliar
        </button>
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-3" role="group" aria-label="Imágenes del producto">
          {images.map((im, k) => (
            <button key={im} type="button" onClick={() => setI(k)} aria-label={`Ver imagen ${k + 1}`} aria-pressed={k === i} className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 bg-white ${k === i ? 'border-plum' : 'border-line'}`}>
              <Image src={im} alt="" fill sizes="80px" className="object-contain p-1.5" />
            </button>
          ))}
        </div>
      )}
      {open && (
        <div role="dialog" aria-modal="true" aria-label={`Imagen ampliada: ${alt}`} className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4" onClick={() => setOpen(false)}>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2 text-sm text-white">Cerrar ✕</button>
          {images.length > 1 && (
            <>
              <button type="button" aria-label="Imagen anterior" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 top-1/2 rounded-full bg-white/10 px-4 py-3 text-white">←</button>
              <button type="button" aria-label="Imagen siguiente" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 top-1/2 rounded-full bg-white/10 px-4 py-3 text-white">→</button>
            </>
          )}
          <div className="relative h-[85vh] w-full max-w-5xl rounded-2xl bg-white" onClick={(e) => e.stopPropagation()}>
            <Image src={src} alt={alt} fill sizes="100vw" className="object-contain p-6" />
          </div>
        </div>
      )}
    </div>
  );
}
