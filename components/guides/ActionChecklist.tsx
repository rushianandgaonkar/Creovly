'use client';

import React, { useState } from 'react';
import type { GuideChecklistItem } from '@/lib/guides';
import { useI18n } from '@/lib/i18n';

interface ActionChecklistProps {
  items: GuideChecklistItem[];
  guideTitle: string;
}

export default function ActionChecklist({ items }: ActionChecklistProps) {
  const [checkedState, setCheckedState] = useState<Record<number, boolean>>({});
  const { t } = useI18n();
  const article = t.guides.article;

  const toggleItem = (index: number) => {
    setCheckedState((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const completedCount = Object.values(checkedState).filter(Boolean).length;
  const counterText = article.checklistCompleted
    .replace('{completed}', String(completedCount))
    .replace('{total}', String(items.length));

  return (
    <section aria-labelledby="action-checklist-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id="action-checklist-heading" className="t-title text-2xl text-[var(--text-ink)]">{article.checklistTitle}</h2>
        <p className="text-base tabular-nums" role="status">{counterText}</p>
      </div>
      <p className="mt-2 text-base">{article.checklistNote}</p>
      <ul className="mt-5 border-b border-[var(--border-hairline)]">
        {items.map((item, index) => (
          <li key={item.title} className="border-t border-[var(--border-hairline)]">
            <label className="group flex cursor-pointer items-start gap-3.5 py-4">
              <input
                type="checkbox"
                checked={!!checkedState[index]}
                onChange={() => toggleItem(index)}
                className="focus-ring mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[var(--brand-primary)]"
              />
              <span className="min-w-0">
                <span className="block text-base font-semibold text-[var(--text-ink)] group-has-checked:text-[var(--text-muted)] group-has-checked:line-through">{item.title}</span>
                <span className="mt-0.5 block text-base">{item.detail}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
