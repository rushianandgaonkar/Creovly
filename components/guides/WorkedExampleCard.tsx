'use client';

import React from 'react';
import type { WorkedExample } from '@/lib/guides';
import { useI18n } from '@/lib/i18n';

interface WorkedExampleCardProps {
  example: WorkedExample;
}

export default function WorkedExampleCard({ example }: WorkedExampleCardProps) {
  const { t } = useI18n();
  const article = t.guides.article;

  return (
    <section aria-labelledby="worked-example-heading" className="rounded-xl bg-[var(--bg-canvas-subtle)] p-6 sm:p-8">
      <h2 id="worked-example-heading" className="t-title text-2xl">{example.title}</h2>
      <p className="mt-3 text-base">
        <strong className="font-semibold text-[var(--text-ink)]">{article.scenarioLabel} </strong>
        {example.scenario}
      </p>
      <h3 className="mt-6 text-base font-semibold text-[var(--text-ink)]">{article.executionStepsLabel}</h3>
      <ol className="mt-3">
        {example.steps.map((step, index) => (
          <li key={step} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-2 border-t border-[var(--border-hairline-strong)] py-3 text-base">
            <span className="font-bold text-[var(--text-ink)] tabular-nums" aria-hidden="true">{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <p className="border-t border-[var(--border-hairline-strong)] pt-4 text-base">
        <strong className="font-semibold text-[var(--text-ink)]">{article.takeawayLabel} </strong>
        {example.conclusion}
      </p>
    </section>
  );
}
