import Link from 'next/link';
import { homeTaskGroups, toolRegistry } from '@/config/site';
import { defaultLocale, translatePath, translations, type Locale } from '@/config/i18n';
import { getMessages } from '@/messages';

const linkClass = 'font-medium text-[var(--brand-accent-deep)] underline underline-offset-2 hover:no-underline';

/** Task-based discovery: groups existing tool links by the job a creator is doing. */
export function HomeTasks({ locale = defaultLocale }: { locale?: Locale }) {
  const tasks = getMessages(locale).home.tasks;
  const toolNames = translations[locale].tools;

  return (
    <section aria-labelledby="home-tasks-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h2 id="home-tasks-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-ink)]">
        {tasks.heading}
      </h2>
      <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-body)] leading-relaxed">{tasks.subheading}</p>
      <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {homeTaskGroups.map((group) => {
          const copy = tasks.groups[group.id];
          return (
            <li key={group.id} className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas-elevated)] shadow-[var(--shadow-whisper)]">
              <h3 className="text-base font-semibold text-[var(--text-ink)]">{copy.title}</h3>
              <p className="mt-1 text-sm text-[var(--text-body)] leading-relaxed">{copy.description}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {group.tools.map((slug) => {
                  const tool = toolRegistry.find((t) => t.slug === slug);
                  if (!tool) return null;
                  return (
                    <li key={slug}>
                      <Link href={translatePath(tool.href, locale)} className={linkClass}>
                        {(toolNames[slug]?.title ?? tool.title).split(' – ')[0]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm">
        <Link href={translatePath('/tools', locale)} className={linkClass}>{tasks.viewAll}</Link>
      </p>
    </section>
  );
}

/** Compact access/privacy/accountability summary linking to the pages that back it up. */
export function HomeTrust({ locale = defaultLocale }: { locale?: Locale }) {
  const trust = getMessages(locale).home.trust;

  return (
    <section aria-labelledby="home-trust-heading" className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
      <div className="border-t border-[var(--border-hairline)] pt-10">
        <h2 id="home-trust-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-ink)]">
          {trust.heading}
        </h2>
        <ul className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {trust.items.map((item) => (
            <li key={item.title} className="p-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas-elevated)]">
              <h3 className="text-base font-semibold text-[var(--text-ink)]">{item.title}</h3>
              <p className="mt-1 text-sm text-[var(--text-body)] leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link href={translatePath('/about', locale)} className={linkClass}>{trust.aboutLink}</Link>
          <Link href={translatePath('/privacy', locale)} className={linkClass}>{trust.privacyLink}</Link>
          <Link href={translatePath('/guides', locale)} className={linkClass}>{trust.guidesLink}</Link>
        </p>
      </div>
    </section>
  );
}
