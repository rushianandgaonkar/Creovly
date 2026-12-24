import type { ReactNode } from 'react';
import type { HeroTone } from '@/types';

/** Page header on a flat category field; `tone` is the category it belongs to. */
export default function PageHero({ children, tone = 'publishing', className = '' }: { children: ReactNode; tone?: HeroTone; className?: string }) {
  return <div data-cat={tone} className={`page-hero cat-field ${className}`}>{children}</div>;
}
