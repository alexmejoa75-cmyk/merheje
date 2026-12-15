'use client';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Milestone } from '@/data/types';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline({ items }: { items: Milestone[] }) {
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-tl-bar]', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 60%', scrub: true } });
      gsap.utils.toArray<HTMLElement>('[data-tl-item]').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="relative ml-3 border-l border-line md:ml-0 md:border-0">
      <span data-tl-bar aria-hidden className="absolute -left-px top-0 hidden h-full w-px origin-top bg-plum md:left-1/2 md:block" />
      {items.map((m, k) => (
        <li key={m.id} data-tl-item className={`relative pb-14 pl-8 md:w-1/2 md:pl-0 ${k % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
          <span aria-hidden className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-cream bg-magenta md:top-3 ${k % 2 ? 'md:-left-[7px]' : 'md:left-auto md:-right-[7px]'}`} />
          {m.image && (
            <div className={`relative mb-5 aspect-[4/3] w-full max-w-[420px] overflow-hidden rounded-[20px] border border-line ${m.image.includes('75-anos') ? 'bg-white' : 'bg-cream'} ${k % 2 ? '' : 'md:ml-auto'}`}>
              <Image src={m.image} alt={`${m.year}: ${m.title}`} fill sizes="(min-width:768px) 420px, 85vw" className={m.image.includes('75-anos') ? 'object-contain p-8' : 'object-cover'} />
            </div>
          )}
          <p className="font-display text-4xl text-plum md:text-6xl">{m.year}</p>
          <h3 className="mt-2 font-display text-xl font-medium">{m.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{m.text}</p>
          <p className="mt-2 text-xs text-muted/80">Fuente: {m.source}</p>
        </li>
      ))}
    </ol>
  );
}
