'use client';
import type { ReactNode } from 'react';
import FadeContent from './reactbits/FadeContent';
import AnimatedContent from './reactbits/AnimatedContent';

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <FadeContent blur duration={0.9} delay={delay} className={className}>
      {children}
    </FadeContent>
  );
}

export function Rise({ children, delay = 0, distance = 60, className }: { children: ReactNode; delay?: number; distance?: number; className?: string }) {
  return (
    <AnimatedContent distance={distance} duration={1} ease="power3.out" delay={delay} className={className}>
      {children}
    </AnimatedContent>
  );
}
