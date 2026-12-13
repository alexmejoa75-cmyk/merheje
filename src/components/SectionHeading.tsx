import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

export default function SectionHeading({ eyebrow, title, intro, action, as: Tag = 'h2', light = false }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; action?: ReactNode; as?: 'h1' | 'h2'; light?: boolean }) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
      <Reveal className="max-w-2xl">
        {eyebrow && <p className={`eyebrow ${light ? 'text-white/60' : 'text-magenta'}`}>{eyebrow}</p>}
        <Tag className={`font-display mt-3 text-[2rem] font-medium leading-[1.05] md:text-5xl ${light ? 'text-white' : ''}`}>{title}</Tag>
        {intro && <p className={`mt-4 text-[1.02rem] leading-relaxed ${light ? 'text-white/70' : 'text-muted'}`}>{intro}</p>}
      </Reveal>
      {action}
    </div>
  );
}
