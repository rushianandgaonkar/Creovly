'use client';

import { useI18n, LocalizedLink } from '@/lib/i18n';

/** Home is implied; the last item is the current page. */
export default function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const { t } = useI18n();
  const trail = [{ label: t.tools.shell.breadcrumbHome, href: '/' }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[var(--text-muted)]">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((item, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={item.label} className="flex min-w-0 items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {last || !item.href ? (
                <span aria-current={last ? 'page' : undefined} className="font-semibold text-[var(--text-ink)]">
                  {item.label}
                </span>
              ) : (
                <LocalizedLink href={item.href} className="focus-ring rounded hover:text-[var(--text-ink)] hover:underline">
                  {item.label}
                </LocalizedLink>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
