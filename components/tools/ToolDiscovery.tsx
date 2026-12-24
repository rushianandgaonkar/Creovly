'use client';

import { useState, useEffect } from 'react';
import Input from '@/components/form/Input';
import Button from '@/components/ui/Button';
import ToolCard from '@/components/ui/ToolCard';
import type { ToolDefinition } from '@/types';
import { useI18n } from '@/lib/i18n';
import { getToolDescription } from '@/config/i18n';
import { getToolTitle } from '@/lib/tool-titles';

export default function ToolDiscovery({ tools }: { tools: ToolDefinition[] }) {
  const { t, locale } = useI18n();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      const cat = params.get('category');
      if (q) setQuery(q);
      if (cat && ['all', 'thumbnail', 'title', 'money-growth'].includes(cat)) {
        setCategory(cat);
      }
    } catch {
      // Ignore malformed search query strings
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      const isInput =
        activeEl &&
        (['INPUT', 'TEXTAREA'].includes(activeEl.tagName) || activeEl.isContentEditable);
      if (event.key === '/' && !isInput) {
        event.preventDefault();
        const input = document.getElementById('tool-search') as HTMLInputElement | null;
        if (input) {
          input.focus();
          input.select();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const localizedCategories = [
    { id: 'thumbnail', label: t.tools.categories.thumbnail.label },
    { id: 'title', label: t.tools.categories.title.label },
    { id: 'money-growth', label: t.tools.categories.moneyGrowth.label },
  ];


  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matches = tools.filter((tool) => {
    const localizedTitle = getToolTitle(t, tool.id, tool.title);
    const localizedDescription = getToolDescription(locale, tool.id, tool.description);
    const text = `${localizedTitle} ${tool.title} ${localizedDescription} ${tool.description} ${tool.categoryLabel}`.toLocaleLowerCase();
    return (
      (category === 'all' || tool.category === category) &&
      terms.every((term) => text.includes(term))
    );
  });

  const categoryCounts: Record<string, number> = {
    all: tools.length,
    ...localizedCategories.reduce((acc, cat) => {
      acc[cat.id] = tools.filter((entry) => entry.category === cat.id).length;
      return acc;
    }, {} as Record<string, number>),
  };

  const countLabel =
    matches.length === 1 ? t.tools.directory.toolSingular : t.tools.directory.toolPlural;
  const statusLabel =
    terms.length || category !== 'all'
      ? t.tools.directory.statusFound
      : t.tools.directory.statusAvailable;

  const countDisplay = t.tools.directory.toolsCount
    .replace('{count}', String(matches.length))
    .replace('{label}', countLabel)
    .replace('{status}', statusLabel);

  return (
    <section id="creator-tools" aria-label={t.tools.directory.heading}>
      <div className="grid gap-x-10 gap-y-5 border-b border-[var(--border-hairline-strong)] pb-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end">
        <Input
          id="tool-search"
          type="search"
          label={t.common.nav.search.replace('...', '')}
          placeholder={t.tools.directory.searchPlaceholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter tools by category">
          {[{ id: 'all', label: t.tools.directory.filterAll }, ...localizedCategories].map((item) => (
            <button
              key={item.id}
              type="button"
              data-cat={item.id}
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className="focus-ring inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-hairline-strong)] px-3.5 text-sm font-semibold text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] aria-pressed:border-[var(--text-ink)] aria-pressed:bg-[var(--cat-field,var(--bg-canvas-inset))]"
            >
              {item.label}
              <span className="tabular-nums">{categoryCounts[item.id] ?? 0}</span>
            </button>
          ))}
          {(query || category !== 'all') && (
            <Button variant="ghost" className="h-11" onClick={() => { setQuery(''); setCategory('all'); }}>
              {t.tools.directory.clearFilters}
            </Button>
          )}
        </div>
      </div>
      <p role="status" aria-live="polite" aria-atomic="true" className="mt-4 text-base text-[var(--text-body)]">{countDisplay}</p>

      {matches.length ? (
        <div className="mt-10 space-y-20">
          {localizedCategories.map((group) => {
            const entries = matches.filter((tool) => tool.category === group.id);
            return entries.length ? (
              <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-20">
                <h2 id={`${group.id}-heading`} className="t-section">{group.label}</h2>
                <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {entries.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      toolId={tool.id}
                      category={tool.category}
                      headingAs="h3"
                      title={getToolTitle(t, tool.id, tool.title)}
                      description={getToolDescription(locale, tool.id, tool.description)}
                      href={tool.href}
                      status={tool.status}
                      badge={tool.badge}
                    />
                  ))}
                </div>
              </section>
            ) : null;
          })}
        </div>
      ) : (
        <div className="mt-10 rounded-xl bg-[var(--bg-canvas-subtle)] p-8">
          <h2 className="t-title">{t.tools.directory.emptyTitle}</h2>
          <p className="mt-2 max-w-[60ch] text-base text-[var(--text-body)]">{t.tools.directory.emptyText.replace('{query}', query)}</p>
        </div>
      )}
    </section>
  );
}
