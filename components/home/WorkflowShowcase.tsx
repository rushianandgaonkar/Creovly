import Link from 'next/link';
import type { ReactNode } from 'react';
import ToolIllustration from '@/components/tools/ToolIllustration';
import { defaultLocale, translatePath, type Locale } from '@/config/i18n';
import { getMessages } from '@/messages';
import { getToolTitle } from '@/lib/tool-titles';

/** Real numbers: public/examples/compressor-source.jpg and thumbnail-compressed.jpg. */
const sizes = [
  { file: 'compressor-source.jpg', label: '1.1 MB', scale: 1 },
  { file: 'thumbnail-compressed.jpg', label: '229 KB', scale: 0.2 },
];

/** The files Publish Studio writes into its ZIP. */
const packageFiles = ['thumbnail.jpg', 'metadata.txt', 'checks.txt', 'project.json'];

/** Heading stays put while the three steps scroll past it. */
export default function WorkflowShowcase({ locale = defaultLocale }: { locale?: Locale }) {
  const t = getMessages(locale);
  const { heading, subheading, steps } = t.home.workflow;

  const rows: { copy: { title: string; description: string }; cat: string; picture: ReactNode; href: string; link: string }[] = [
    {
      copy: steps.pack,
      cat: 'thumbnail',
      href: '/tools/youtube-thumbnail-compressor',
      link: getToolTitle(t, 'youtube-thumbnail-compressor', 'YouTube Thumbnail Compressor'),
      picture: (
        <div className="grid h-full content-center gap-5 p-6 sm:p-10">
          {sizes.map((size) => (
            <div key={size.file}>
              <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-3xl font-extrabold tracking-tight tabular-nums [font-stretch:80%] sm:text-5xl">{size.label}</span>
                <span className="font-mono text-xs text-[var(--field-body)]">{size.file}</span>
              </p>
              <span className="mt-2 block h-4 origin-left rounded-sm bg-[var(--field-ink)]" style={{ transform: `scaleX(${size.scale})` }} aria-hidden="true" />
            </div>
          ))}
        </div>
      ),
    },
    {
      copy: steps.audit,
      cat: 'title',
      href: '/tools/youtube-title-checker',
      link: getToolTitle(t, 'youtube-title-checker', 'YouTube Title Checker'),
      picture: <ToolIllustration toolId="youtube-title-checker" />,
    },
    {
      copy: steps.export,
      cat: 'publishing',
      href: '/studio',
      link: t.home.destinations.studio.buttonText,
      picture: (
        <ul className="grid h-full content-center p-6 font-mono text-base sm:p-10 sm:text-xl">
          {packageFiles.map((file) => (
            <li key={file} className="border-t border-[var(--field-rule)] py-2.5 first:border-t-0">{file}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section aria-labelledby="workflow-heading" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-x-16 lg:pt-36">
      <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <h2 id="workflow-heading" className="t-section">{heading}</h2>
        <p className="t-lead mt-4 max-w-[46ch]">{subheading}</p>
      </div>
      <ol className="mt-10 space-y-14 lg:col-span-7 lg:mt-0 lg:space-y-20">
        {rows.map((row) => (
          <li key={row.href} data-cat={row.cat} className="reveal">
            <div className="cat-field aspect-[16/11] overflow-clip rounded-xl sm:aspect-[16/8]">{row.picture}</div>
            <h3 className="t-title mt-5">{row.copy.title}</h3>
            <p className="mt-2 max-w-[60ch] text-base text-[var(--text-body)]">{row.copy.description}</p>
            <p className="mt-3 text-base"><Link href={translatePath(row.href, locale)} className="text-link focus-ring rounded">{row.link}</Link></p>
          </li>
        ))}
      </ol>
    </section>
  );
}
