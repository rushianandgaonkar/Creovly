'use client';

import { toolGuidance, titleDemonstration } from '@/config/tool-guidance';
import assets from '@/config/tool-example-assets.json';
import { analyzeTitle } from '@/lib/title-analysis';
import { calculateCreator, calculatorDefinitions, formatCalculatorMetric } from '@/lib/creator-calculators';
import ComparisonSlider from './ComparisonSlider';
import { useI18n } from '@/lib/i18n';
import { toolPlaybookTranslations } from '@/config/tool-guidance-i18n';

export default function ToolDemonstration({ slug }: { slug: string }) {
  const { locale } = useI18n();
  const playbook = toolPlaybookTranslations[locale] || toolPlaybookTranslations.en;
  const demoText = playbook.demonstration;

  const guidance = toolGuidance[slug];
  if (!guidance || !(guidance.image || guidance.titleExample || guidance.calculator)) return null;
  const example = guidance.image;
  const definition = guidance.calculator ? calculatorDefinitions[guidance.calculator] : undefined;
  const calculation = guidance.calculator && definition ? calculateCreator(guidance.calculator, definition.example) : undefined;

  return (
    <section id="tool-example" className="doc-section scroll-mt-20" aria-labelledby="example-heading">
      <div className="doc-head">
        <h2 id="example-heading" className="t-section text-[var(--text-ink)]">
          {example ? demoText.inspectionHeading : guidance.titleExample ? demoText.titleHeading : demoText.calcHeading}
        </h2>
        <p className="mt-3 max-w-[40ch] text-base text-[var(--text-body)]">
          {example ? demoText.inspectionSubheading : guidance.titleExample ? demoText.titleSubheading : demoText.calcSubheading}
        </p>
      </div>
      <div className="doc-body">
      {example && (() => {
        const beforeAsset = assets[example.before as keyof typeof assets];
        const afterAsset = assets[example.after as keyof typeof assets];
        return (
          <div className="space-y-4">
            <ComparisonSlider
              beforeSrc={`/examples/${example.before}`}
              afterSrc={`/examples/${example.after}`}
              beforeLabel={example.beforeLabel}
              afterLabel={example.afterLabel}
              width={beforeAsset?.width || 800}
              height={beforeAsset?.height || 480}
              transparentAfter={example.transparent}
              portrait={example.portrait}
            />
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-[var(--text-body)]">
              <span className="tabular-nums">
                {beforeAsset?.width} × {beforeAsset?.height} px
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <a
                  href={`/examples/${example.before}`}
                  download
                  className="text-link focus-ring rounded"
                >
                  {demoText.downloadOriginal} {example.before.endsWith('.png') ? 'PNG' : 'JPEG'}
                </a>
                <a
                  href={`/examples/${example.after}`}
                  download
                  className="text-link focus-ring rounded"
                >
                  {demoText.downloadProcessed} {example.after.endsWith('.png') ? 'PNG' : 'JPEG'}
                </a>
              </div>
            </div>
            <p className="max-w-[68ch] text-base text-[var(--text-body)]">{example.note}</p>
          </div>
        );
      })()}

      {guidance.titleExample && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          {[titleDemonstration.before, titleDemonstration.after].map((text, index) => {
            const analysis = analyzeTitle(text, titleDemonstration.phrase);
            return (
              <article
                key={text}
                className="min-w-0 border-t-2 border-[var(--text-ink)] pt-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--text-ink)]">
                      {index === 0 ? demoText.beforeDraft : demoText.afterDraft}
                    </span>
                    <span
                      className={`text-sm tabular-nums px-2 py-0.5 rounded border ${
                        index === 0
                          ? 'bg-[var(--state-warning-bg)] text-[var(--state-warning-text)] border-[var(--state-warning-border)]'
                          : 'bg-[var(--state-success-bg)] text-[var(--state-success-text)] border-[var(--state-success-border)]'
                      }`}
                    >
                      {analysis.characters} units
                    </span>
                  </div>
                  <p className="mt-3 text-xl leading-snug font-bold break-words text-[var(--text-ink)]">
                    &ldquo;{text}&rdquo;
                  </p>
                  <ul className="mt-3 space-y-1.5 text-base text-[var(--text-body)]">
                    {analysis.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {definition && calculation && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            <div className="min-w-0 border-t-2 border-[var(--text-ink)] pt-4">
              <h3 className="t-title mb-2 text-[var(--text-ink)]">
                Sample Inputs
              </h3>
              <dl className="text-base">
                {definition.fields.map((field) => (
                  <div key={field.key} className="flex flex-wrap justify-between gap-x-4 border-b border-[var(--border-hairline)] py-2.5">
                    <dt className="text-[var(--text-body)]">{field.label}</dt>
                    <dd className="font-semibold text-[var(--text-ink)] tabular-nums">
                      {Number(definition.example[field.key]).toLocaleString('en-US')}{' '}
                      {field.suffix ?? ''}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="min-w-0 border-t-2 border-[var(--text-ink)] pt-4">
              <h3 className="t-title mb-2 text-[var(--text-ink)]">
                Calculated Output
              </h3>
              <dl className="text-base">
                {calculation.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-wrap justify-between gap-x-4 border-b border-[var(--border-hairline)] py-2.5">
                    <dt className="text-[var(--text-body)]">{metric.label}</dt>
                    <dd className="font-semibold text-[var(--text-ink)] tabular-nums">
                      {formatCalculatorMetric(metric)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <p className="mt-6 max-w-[68ch] text-base break-words text-[var(--text-body)]">
            Formula: {calculation.formula}
          </p>
          <p className="mt-2 max-w-[68ch] text-base text-[var(--text-body)]">{definition.note}</p>
        </>
      )}
      </div>
    </section>
  );
}
