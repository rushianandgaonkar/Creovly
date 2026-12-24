'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Plus, Search, X } from 'lucide-react';
import Wordmark from '../ui/Wordmark';
import ThemeToggle from '../ui/ThemeToggle';
import Button from '../ui/Button';
import LanguageSelector from './LanguageSelector';
import ToolsMenu from './ToolsMenu';
import QuickSearchModal from '../ui/QuickSearchModal';
import { navItems, toolCategories, toolRegistry } from '@/config/site';
import { useI18n, LocalizedLink } from '@/lib/i18n';
import { stripLocale } from '@/config/i18n';
import { getToolTitle, shortToolTitle } from '@/lib/tool-titles';

type OpenPanel = 'tools' | 'mobile' | null;
const toggleIds = { tools: 'tools-toggle', mobile: 'navigation-toggle' };

export default function Header() {
  const currentPath = usePathname() || '/';
  const { t, translateHref } = useI18n();
  const canonicalPath = stripLocale(currentPath);
  const [panel, setPanel] = useState<OpenPanel>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const close = () => setPanel(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null;
      const isInput = activeEl && (['INPUT', 'TEXTAREA'].includes(activeEl.tagName) || activeEl.isContentEditable);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !isInput)) {
        e.preventDefault();
        setPanel(null);
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => setPanel(null), [currentPath]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setPanel(null);
      document.getElementById(toggleIds[panel])?.focus();
    };
    const onOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setPanel(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
    };
  }, [panel]);

  const navLabels: Record<string, string> = {
    '/checklist': t.common.nav.checklist,
    '/guides': t.common.nav.guides,
  };
  const isActive = (href: string) => canonicalPath === href || canonicalPath.startsWith(`${href}/`);
  const navClass = (active: boolean) =>
    `focus-ring inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-sm xl:px-3 font-semibold transition-colors ${
      active ? 'bg-[var(--bg-canvas-subtle)] text-[var(--text-ink)]' : 'text-[var(--text-body)] hover:bg-[var(--bg-canvas-subtle)] hover:text-[var(--text-ink)]'
    }`;
  const iconButton = 'focus-ring inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[var(--text-body)] transition-colors hover:bg-[var(--bg-canvas-subtle)] hover:text-[var(--text-ink)]';

  return (
    <header ref={header} className="sticky top-0 z-50 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-4 xl:gap-8">
          <LocalizedLink href="/" onClick={close} className="focus-ring inline-flex items-center rounded-md" aria-label="Creovly Homepage">
            <Wordmark size="md" />
          </LocalizedLink>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            <button
              id="tools-toggle"
              type="button"
              aria-expanded={panel === 'tools'}
              aria-controls="tools-menu"
              onClick={() => setPanel(panel === 'tools' ? null : 'tools')}
              className={`${navClass(panel === 'tools' || isActive('/tools'))} cursor-pointer`}
            >
              {t.common.nav.tools}
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${panel === 'tools' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {/* Directly after its button so Tab moves into it; it is positioned against the header. */}
            {panel === 'tools' && <ToolsMenu id="tools-menu" currentPath={canonicalPath} onNavigate={close} />}
            {navItems.map((item) => (
              <LocalizedLink key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} className={navClass(isActive(item.href))}>
                {navLabels[item.href] ?? item.name}
              </LocalizedLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1 xl:gap-2">
          <button type="button" onClick={() => { close(); setSearchModalOpen(true); }} className={`${iconButton} xl:hidden`} aria-label={t.common.nav.openSearchPalette}>
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => { close(); setSearchModalOpen(true); }}
            aria-label={t.common.nav.openSearchPalette}
            className="focus-ring hidden h-10 w-52 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-control)] px-3 text-sm text-[var(--text-muted)] transition-colors hover:border-[var(--text-ink)] hover:text-[var(--text-ink)] xl:inline-flex"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="flex-1 text-left">{t.common.nav.search.replace('...', '')}</span>
            <kbd className="font-mono text-xs">{t.common.nav.searchShortcut}</kbd>
          </button>
          <div className="hidden lg:block"><LanguageSelector /></div>
          <ThemeToggle className={iconButton} />
          <div className="hidden sm:block"><Button href={translateHref('/studio')}>{t.common.nav.studio}</Button></div>
          <button
            id="navigation-toggle"
            type="button"
            onClick={() => setPanel(panel === 'mobile' ? null : 'mobile')}
            className={`${iconButton} lg:hidden`}
            aria-expanded={panel === 'mobile'}
            aria-controls="mobile-navigation"
            aria-label={panel === 'mobile' ? t.common.nav.closeNavigationMenu : t.common.nav.openNavigationMenu}
          >
            {panel === 'mobile' ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {panel === 'mobile' && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="menu-drop absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] space-y-6 overflow-y-auto border-y border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 pt-2 pb-8 lg:hidden"
        >
          <div>
            {toolCategories.map((category) => (
              <details key={category.id} data-cat={category.id} name="mobile-tools" className="fold">
                <summary>
                  <span className="flex items-center gap-3">
                    <span className="h-5 w-2 rounded-sm bg-[var(--cat-bar)]" aria-hidden="true" />
                    {t.tools.categories[category.message].label}
                  </span>
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </summary>
                <ul className="pb-4 pl-5">
                  {toolRegistry.filter((tool) => tool.category === category.id).map((tool) => (
                    <li key={tool.id}>
                      <LocalizedLink href={tool.href} onClick={close} aria-current={canonicalPath === tool.href ? 'page' : undefined} className="focus-ring block rounded-md py-2.5 text-base text-[var(--text-body)] aria-[current]:font-semibold aria-[current]:text-[var(--text-ink)]">
                        {shortToolTitle(getToolTitle(t, tool.id, tool.title))}
                      </LocalizedLink>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <ul>
            {[{ href: '/tools', label: t.home.tasks.viewAll }, ...navItems.map((item) => ({ href: item.href, label: navLabels[item.href] ?? item.name }))].map((item) => (
              <li key={item.href}>
                <LocalizedLink href={item.href} onClick={close} className="focus-ring block rounded-md py-2.5 text-lg font-semibold text-[var(--text-ink)]">{item.label}</LocalizedLink>
              </li>
            ))}
          </ul>
          <Button href={translateHref('/studio')} size="lg" className="w-full" onClick={close}>{t.common.nav.studio}</Button>
          <LanguageSelector variant="footer" />
        </nav>
      )}

      <QuickSearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </header>
  );
}
