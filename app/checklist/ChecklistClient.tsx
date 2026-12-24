'use client';

import React, { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import PageHero from '@/components/ui/PageHero';
import { useI18n } from '@/lib/i18n';

export const ChecklistClient: React.FC = () => {
  const { t, translateHref } = useI18n();
  const [checkedState, setCheckedState] = useState<Record<string, boolean>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  const sections = t.checklist.sections;

  useEffect(() => {
    try {
      const stored = localStorage.getItem('creovly-checklist');
      if (stored) {
        setCheckedState(JSON.parse(stored));
      }
    } catch (_) {}
    setIsLoaded(true);
  }, []);

  const toggleItem = (id: string) => {
    setCheckedState((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('creovly-checklist', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const handleReset = () => {
    setCheckedState({});
    try {
      localStorage.removeItem('creovly-checklist');
    } catch (_) {}
  };

  const totalItems = sections.reduce((acc, sec) => acc + sec.items.length, 0);
  const completedCount = isLoaded
    ? sections
        .flatMap((s) => s.items)
        .filter((item) => checkedState[item.id]).length
    : 0;

  const handleExportText = () => {
    const lines: string[] = [
      `${t.checklist.hero.heading}`,
      `${t.checklist.status.completed.replace('{count}', String(completedCount)).replace('{total}', String(totalItems))}`,
      '',
    ];

    sections.forEach((section) => {
      lines.push(`--- ${section.title} ---`);
      section.items.forEach((item) => {
        const mark = checkedState[item.id] ? '[x]' : '[ ]';
        lines.push(`${mark} ${item.title}`);
        lines.push(`    ${item.description}`);
      });
      lines.push('');
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'pre-publish-checklist.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  };

  const progress = totalItems > 0 ? completedCount / totalItems : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <PageHero className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <h1 className="t-page">{t.checklist.hero.heading}</h1>
          <p className="mt-3 max-w-[58ch] text-base text-[var(--text-body)] sm:text-lg">{t.checklist.hero.subheading}</p>
        </div>
        <div>
          <p className="flex items-baseline justify-between gap-4 text-base">
            <span>{t.checklist.status.auditReadiness} <strong>{t.checklist.status.completed.replace('{count}', String(completedCount)).replace('{total}', String(totalItems))}</strong></span>
            <span className="text-4xl leading-none font-extrabold tabular-nums [font-stretch:80%]">{Math.round(progress * 100)}%</span>
          </p>
          <div className="mt-3 h-3 overflow-clip rounded-sm bg-[var(--field-rule)]" aria-hidden="true">
            <div className="h-full origin-left bg-[var(--field-ink)] transition-transform duration-300" style={{ transform: `scaleX(${progress})` }} />
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold">
            <button type="button" onClick={handleExportText} className="focus-ring cursor-pointer rounded underline underline-offset-4 hover:decoration-2">{t.checklist.status.exportButton}</button>
            {isLoaded && completedCount > 0 && (
              <button type="button" onClick={handleReset} aria-label={t.checklist.status.resetAria} className="focus-ring cursor-pointer rounded underline underline-offset-4 hover:decoration-2">{t.checklist.status.resetButton}</button>
            )}
          </div>
        </div>
      </PageHero>

      {isLoaded && completedCount === totalItems && totalItems > 0 && (
        <div role="status" className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--state-success-border)] bg-[var(--state-success-bg)] p-5">
          <strong className="text-lg text-[var(--state-success-text)]">{t.checklist.status.allComplete}</strong>
          <Button href={translateHref('/studio')}>{t.checklist.status.packageStudioButton}</Button>
        </div>
      )}

      <div className="mt-6">
        {sections.map((section) => {
          const groupCompleted = section.items.filter((i) => checkedState[i.id]).length;
          const isGroupAllDone = groupCompleted === section.items.length && section.items.length > 0;
          return (
            <section key={section.title} className="doc-section first:border-t-0" aria-label={section.title}>
              <div className="doc-head">
                <h2 className="t-title text-2xl text-[var(--text-ink)]">{section.title}</h2>
                <p className={`mt-1 text-base tabular-nums ${isGroupAllDone ? 'font-semibold text-[var(--state-success-text)]' : 'text-[var(--text-muted)]'}`}>
                  {t.checklist.status.itemsCount.replace('{completed}', String(groupCompleted)).replace('{total}', String(section.items.length))}
                </p>
              </div>
              <ul className="doc-body border-b border-[var(--border-hairline)]">
                {section.items.map((item) => (
                  <li key={item.id} className="border-t border-[var(--border-hairline)] first:border-t-0 first:[&>label]:pt-0">
                    <label className="group flex cursor-pointer items-start gap-4 py-4">
                      <input
                        type="checkbox"
                        checked={Boolean(checkedState[item.id])}
                        onChange={() => toggleItem(item.id)}
                        className="focus-ring mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-[var(--brand-primary)]"
                      />
                      <span>
                        <span className="block text-lg leading-snug font-semibold text-[var(--text-ink)] group-has-checked:text-[var(--text-muted)] group-has-checked:line-through">{item.title}</span>
                        <span className="mt-1 block max-w-[62ch] text-base text-[var(--text-body)]">{item.description}</span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-8 sm:flex-row sm:items-center">
        <p className="max-w-[60ch] text-base text-[var(--text-body)]">{t.checklist.status.storageNotice}</p>
        <Button href={translateHref('/studio')} size="lg">{t.checklist.status.openStudioButton}</Button>
      </div>
    </div>
  );
};

export default ChecklistClient;
