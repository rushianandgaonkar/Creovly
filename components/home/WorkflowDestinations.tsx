'use client';

import Button from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n';

export default function WorkflowDestinations() {
  const { t, translateHref } = useI18n();
  const { checklist, studio } = t.home.destinations;

  return (
    <section aria-label="Pre-publish workflow options" className="mx-auto mt-24 max-w-6xl px-4 sm:px-6 lg:mt-36">
      <div className="reveal grid overflow-clip rounded-xl lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <article data-cat="publishing" className="cat-field flex flex-col items-start p-7 sm:p-10 lg:min-h-96">
          <h2 className="t-section">{studio.title}</h2>
          <p className="t-lead mt-4 max-w-[48ch]">{studio.description}</p>
          <Button href={translateHref('/studio')} size="lg" className="mt-8 lg:mt-auto">{studio.buttonText}</Button>
        </article>
        <article className="flex flex-col items-start bg-[var(--bg-canvas-subtle)] p-7 sm:p-10">
          <h2 className="text-3xl leading-tight font-bold">{checklist.title}</h2>
          <p className="mt-4 max-w-[42ch] text-base text-[var(--text-body)]">{checklist.description}</p>
          <Button href={translateHref('/checklist')} variant="outline" size="lg" className="mt-8 lg:mt-auto">{checklist.buttonText}</Button>
        </article>
      </div>
    </section>
  );
}
