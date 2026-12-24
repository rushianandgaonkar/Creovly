'use client';

import Wordmark from '../ui/Wordmark';
import ColorBars from '../ui/ColorBars';
import LanguageSelector from './LanguageSelector';
import { siteConfig, toolCategories, toolRegistry } from '@/config/site';
import { useI18n, LocalizedLink } from '@/lib/i18n';
import { getToolTitle } from '@/lib/tool-titles';

export default function Footer() {
  const { t } = useI18n();
  const labels = t.common.footer.categories;

  const columns = [
    ...toolCategories.map((category) => ({
      id: category.id as string,
      title: labels[category.message],
      items: toolRegistry.filter((tool) => tool.category === category.id).map((tool) => ({ name: getToolTitle(t, tool.id, tool.title), href: tool.href })),
    })),
    {
      id: 'publishing',
      title: labels.publishing,
      items: [
        { name: t.common.nav.studio, href: '/studio' },
        { name: t.common.nav.checklist, href: '/checklist' },
        { name: t.common.nav.guides, href: '/guides' },
      ],
    },
    {
      id: 'company',
      title: labels.company,
      items: [
        { name: t.common.nav.about, href: '/about' },
        { name: t.common.nav.contact, href: '/contact' },
        { name: t.common.nav.privacy, href: '/privacy' },
        { name: t.common.nav.terms, href: '/terms' },
      ],
    },
  ];
  const [thumbnail, title, money, publishing, company] = columns;

  const list = (column: (typeof columns)[number], twoUp = false) => (
    <div key={column.id}>
      <h2 className="text-base font-bold tracking-normal text-[var(--mast-ink)]">{column.title}</h2>
      <ul className={`mt-3 text-sm ${twoUp ? 'gap-x-8 sm:columns-2' : ''}`}>
        {column.items.map((item) => (
          <li key={item.href} className="break-inside-avoid">
            <LocalizedLink href={item.href} className="focus-ring inline-block rounded py-1.5 leading-snug text-[var(--mast-muted)] transition-colors hover:text-[var(--mast-ink)]">
              {item.name}
            </LocalizedLink>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="mt-auto">
      <ColorBars className="bars-grow h-14 sm:h-24" />
      <div className="bg-[var(--mast-bg)] text-[var(--mast-ink)] [--text-ink:var(--mast-ink)]">
        <div className="mx-auto max-w-6xl px-4 pt-14 pb-10 sm:px-6 lg:pt-20">
          <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12 lg:items-end">
            <p className="t-section lg:col-span-7">{t.home.hero.subtitle}</p>
            <p className="max-w-[52ch] text-base text-[var(--mast-muted)] lg:col-span-5">{t.home.hero.description}</p>
          </div>

          <nav aria-label="Footer" className="mt-14 grid gap-x-8 gap-y-10 border-t border-[var(--mast-rule)] pt-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="sm:col-span-2 lg:col-span-5">{list(thumbnail, true)}</div>
            <div className="lg:col-span-3">{list(title)}</div>
            <div className="lg:col-span-2">{list(money)}</div>
            <div className="space-y-10 lg:col-span-2">
              {list(publishing)}
              {list(company)}
            </div>
          </nav>

          <div className="mt-12 flex flex-col gap-6 border-t border-[var(--mast-rule)] pt-8 lg:flex-row lg:items-center lg:justify-between">
            <LocalizedLink href="/" className="focus-ring inline-flex rounded-md" aria-label="Creovly Homepage">
              <Wordmark size="lg" />
            </LocalizedLink>
            <LanguageSelector variant="footer" />
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-2 text-xs text-[var(--mast-muted)] lg:grid-cols-12">
            <p className="max-w-[72ch] lg:col-span-7">&copy; {new Date().getFullYear()} {siteConfig.name}. {t.common.footer.copyright}</p>
            <p className="lg:col-span-5 lg:text-right">{t.common.footer.disclaimer} {t.common.footer.sampleMedia}.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
