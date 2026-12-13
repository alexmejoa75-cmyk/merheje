import Image from 'next/image';
import Link from 'next/link';
import BrandLogo from './BrandLogo';
import SpotlightCard from './reactbits/SpotlightCard';
import type { Brand } from '@/data/types';

export default function BrandCard({ brand, productCount }: { brand: Brand; productCount: number }) {
  return (
    <SpotlightCard theme="light" spotlightColor={brand.colors.accent} intensity={0.35} className="group !rounded-[26px] !p-0 h-full">
      <div className="flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden" style={{ background: brand.colors.soft }}>
          <Image src={brand.heroImage} alt={`${brand.name}: imagen representativa`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 45vw, 90vw" className="object-contain p-6 transition-transform duration-700 ease-out-expo group-hover:scale-105" />
          <span className="absolute left-0 top-0 h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${brand.colors.primary}, ${brand.colors.accent})` }} />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <BrandLogo brand={brand} className="h-7" />
          <p className="text-sm leading-relaxed text-muted">{brand.summary}</p>
          <div className="mt-auto flex items-center justify-between pt-3">
            <span className="text-xs text-muted">{productCount} productos</span>
            <Link href={`/marcas/${brand.slug}`} className="rounded-full px-4 py-2 text-sm font-semibold text-white transition-transform group-hover:translate-x-0.5" style={{ background: brand.colors.primary }}>
              Descubrí la marca<span className="sr-only">: {brand.name}</span>
            </Link>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
