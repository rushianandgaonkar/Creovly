'use client';

import { useI18n } from '@/lib/i18n';
import { toolGuidance } from '@/config/tool-guidance';
import { toolPlaybookTranslations } from '@/config/tool-guidance-i18n';

export default function ToolSteps({ slug }: { slug: string }) {
  const { locale } = useI18n();
  const playbook = toolPlaybookTranslations[locale] || toolPlaybookTranslations.en;
  const steps = playbook.tools[slug] || toolGuidance[slug]?.steps;

  if (!steps) return null;

  return (
    <section id="how-to-use" className="doc-section scroll-mt-20" aria-labelledby="steps-heading">
      <div className="doc-head">
        <h2 id="steps-heading" className="t-section text-[var(--text-ink)]">{playbook.heading}</h2>
        <p className="mt-3 max-w-[40ch] text-base text-[var(--text-body)]">{playbook.subheading}</p>
      </div>
      <ol className="doc-body">
        {steps.map((step, index) => (
          <li key={step.title} className="reveal grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-[var(--border-hairline)] py-6 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[4rem_minmax(0,1fr)]">
            <span className="text-4xl leading-none font-extrabold text-[var(--text-ink)] tabular-nums [font-stretch:78%] sm:text-5xl" aria-hidden="true">{index + 1}</span>
            <div>
              <h3 className="t-title text-[var(--text-ink)]">{step.title}</h3>
              <p className="mt-2 max-w-[60ch] text-base text-[var(--text-body)]">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
