/* eslint-disable @next/next/no-img-element */
import type { Brand } from '@/data/types';

/**
 * Logos oficiales (vectores extraídos de "Logos - todos.pdf", sin redibujar).
 * Se muestran con sus colores originales; en fondos oscuros se usa la versión en blanco
 * que el manual de identidad permite (logo en blanco sobre fondo de color).
 */
export default function BrandLogo({
  brand,
  white = false,
  className = 'h-8',
}: {
  brand: Pick<Brand, 'name' | 'logo'>;
  white?: boolean;
  className?: string;
}) {
  if (!brand.logo) return <span className={`font-display font-semibold ${className}`}>{brand.name}</span>;
  return (
    <img
      src={brand.logo}
      alt={brand.name}
      className={`w-auto max-w-none object-contain ${className}`}
      style={white ? { filter: 'brightness(0) invert(1)' } : undefined}
      decoding="async"
    />
  );
}
