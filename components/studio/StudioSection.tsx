import type { ReactNode } from 'react';

export default function StudioSection({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return <section className={`min-w-0 space-y-5 rounded-xl border border-[var(--border-hairline-strong)] bg-[var(--bg-canvas-elevated)] p-5 sm:p-7 ${className}`}>
    <h2 className="t-title">{title}</h2>
    {children}
  </section>;
}
