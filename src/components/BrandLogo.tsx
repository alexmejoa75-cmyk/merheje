/* eslint-disable @next/next/no-img-element */
import type { Brand } from '@/data/types';

/** Muestra el logo oficial sin alterarlo. Los SVG vectorizados del catálogo se colorean con el color oficial de la marca. */
export default function BrandLogo({ brand, color, className = 'h-8' }: { brand: Pick<Brand, 'name' | 'logo' | 'colors'>; color?: string; className?: string }) {
  if (!brand.logo) return <span className={`font-display font-semibold ${className}`}>{brand.name}</span>;
  if (brand.logo.endsWith('.svg')) {
    return (
      <span
        role="img"
        aria-label={brand.name}
        className={`inline-block aspect-[var(--ar)] ${className}`}
        style={{
          ['--ar' as string]: brand.logo.includes('curvex') ? '230/115' : brand.logo.includes('unhex') ? '250/55' : '320/72',
          backgroundColor: color ?? brand.colors.primary,
          WebkitMaskImage: `url(${brand.logo})`,
          maskImage: `url(${brand.logo})`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />
    );
  }
  return <img src={brand.logo} alt={brand.name} className={`w-auto object-contain ${className}`} loading="lazy" />;
}
