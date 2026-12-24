import Link from 'next/link';
import { homeTaskGroups, toolRegistry } from '@/config/site';
import { defaultLocale, translatePath, translations, type Locale } from '@/config/i18n';
import { getMessages } from '@/messages';
import { shortToolTitle } from '@/lib/tool-titles';

/** Task-based discovery: one row per job, with the tools that do it. */
export function HomeTasks({ locale = defaultLocale }: { locale?: Locale }) {
  const tasks = getMessages(locale).home.tasks;
  const toolNames = translations[locale].tools;

  return (
    <section aria-labelledby="home-tasks-heading" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:pt-36">
      <h2 id="home-tasks-heading" className="t-section">{tasks.heading}</h2>
      <p className="t-lead mt-4 max-w-[60ch]">{tasks.subheading}</p>
      <ul className="mt-12 border-b border-[var(--border-hairline-strong)]">
        {homeTaskGroups.map((group) => {
          const copy = tasks.groups[group.id];
          return (
            <li key={group.id} className="grid gap-x-8 gap-y-4 border-t border-[var(--border-hairline-strong)] py-7 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="t-title">{copy.title}</h3>
                <p className="mt-1 max-w-[42ch] text-base text-[var(--text-body)]">{copy.description}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2 lg:col-span-7">
                {group.tools.map((slug) => {
                  const tool = toolRegistry.find((entry) => entry.slug === slug);
                  if (!tool) return null;
                  return (
                    <li key={slug} data-cat={tool.category}>
                      <Link
                        href={translatePath(tool.href, locale)}
                        className="focus-ring inline-flex min-h-11 items-center gap-2.5 rounded-lg border border-[var(--border-hairline-strong)] px-3.5 py-2 text-sm leading-snug font-semibold text-[var(--text-ink)] transition-colors hover:border-[var(--cat-field)] hover:bg-[var(--cat-field)]"
                      >
                        <span className="h-4 w-1.5 shrink-0 rounded-sm bg-[var(--cat-bar)]" aria-hidden="true" />
                        {shortToolTitle((toolNames[slug]?.title ?? tool.title).split(' – ')[0])}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Access, privacy and accountability in one band, linking to the pages that back it up. */
export function HomeTrust({ locale = defaultLocale }: { locale?: Locale }) {
  const trust = getMessages(locale).home.trust;

  return (
    <section aria-labelledby="home-trust-heading" className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-6 lg:pt-36 lg:pb-32">
      <h2 id="home-trust-heading" className="t-section">{trust.heading}</h2>
      <ul className="mt-10 grid gap-y-8 md:grid-cols-3">
        {trust.items.map((item) => (
          <li key={item.title} className="border-t border-[var(--border-hairline-strong)] pt-5 md:border-t-0 md:border-l md:px-8 md:pt-1 md:first:border-l-0 md:first:pl-0">
            <h3 className="t-title">{item.title}</h3>
            <p className="mt-2 max-w-[38ch] text-base text-[var(--text-body)]">{item.body}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-base">
        <Link href={translatePath('/about', locale)} className="text-link focus-ring rounded">{trust.aboutLink}</Link>
        <Link href={translatePath('/privacy', locale)} className="text-link focus-ring rounded">{trust.privacyLink}</Link>
        <Link href={translatePath('/guides', locale)} className="text-link focus-ring rounded">{trust.guidesLink}</Link>
      </p>
    </section>
  );
}
