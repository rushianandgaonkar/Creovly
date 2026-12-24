'use client';

import { ArrowRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { toolCategories, toolRegistry } from '@/config/site';
import { useI18n, LocalizedLink } from '@/lib/i18n';
import { getToolTitle, shortToolTitle } from '@/lib/tool-titles';

const columns = { thumbnail: 'col-span-5', title: 'col-span-4', 'money-growth': 'col-span-3' };

/** Desktop panel under the header: every tool, grouped by category colour. */
export default function ToolsMenu({ id, currentPath, onNavigate }: { id: string; currentPath: string; onNavigate: () => void }) {
  const { t } = useI18n();

  return (
    <div id={id} className="menu-drop absolute inset-x-0 top-full border-y border-[var(--border-hairline)] bg-[var(--bg-canvas-elevated)] shadow-[var(--shadow-floating)]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-12 gap-x-8">
          {toolCategories.map((category, index) => (
            <div key={category.id} data-col data-cat={category.id} style={{ '--i': index } as CSSProperties} className={columns[category.id]}>
              <div className="h-1.5 rounded-sm bg-[var(--cat-bar)]" aria-hidden="true" />
              <h2 className="mt-4 mb-2 text-base font-bold tracking-normal text-[var(--text-ink)]">
                {t.tools.categories[category.message].label}
              </h2>
              <ul className={category.id === 'thumbnail' ? 'gap-x-6 columns-2' : undefined}>
                {toolRegistry.filter((tool) => tool.category === category.id).map((tool) => {
                  const active = currentPath === tool.href;
                  return (
                    <li key={tool.id} className="break-inside-avoid">
                      <LocalizedLink
                        href={tool.href}
                        onClick={onNavigate}
                        aria-current={active ? 'page' : undefined}
                        className={`row-link focus-ring rounded-md py-1.5 text-sm leading-snug hover:text-[var(--text-ink)] ${active ? 'font-semibold text-[var(--text-ink)]' : 'text-[var(--text-body)]'}`}
                      >
                        {shortToolTitle(getToolTitle(t, tool.id, tool.title))}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </LocalizedLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t border-[var(--border-hairline)] pt-5 text-sm">
          <LocalizedLink href="/tools" onClick={onNavigate} className="text-link focus-ring rounded">{t.home.tasks.viewAll}</LocalizedLink>
          <LocalizedLink href="/tools/thumbnail" onClick={onNavigate} className="text-link focus-ring rounded">{t.tools.categories.thumbnail.title}</LocalizedLink>
        </div>
      </div>
    </div>
  );
}
