'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { selectorLanguages, translatePath, type Locale } from '@/config/i18n';
import { useI18n } from '@/lib/i18n';

interface LanguageSelectorProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export default function LanguageSelector({ variant = 'header', className = '' }: LanguageSelectorProps) {
  const pathname = usePathname() || '/';
  const { t, locale } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const label = t.common.footer.languageSelectLabel;

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  if (variant === 'footer') {
    return (
      <nav aria-label={label} className={className}>
        <ul className="-mx-3 flex flex-wrap gap-y-1 text-sm">
          {selectorLanguages.map((lang) => {
            const selected = lang.code === locale;
            return (
              <li key={lang.code}>
                <Link
                  href={translatePath(pathname, lang.code as Locale)}
                  hrefLang={lang.code}
                  aria-current={selected ? 'true' : undefined}
                  className={`focus-ring inline-flex min-h-10 items-center rounded-lg px-3 hover:underline ${selected ? 'font-bold underline decoration-2 underline-offset-4' : 'opacity-80 hover:opacity-100'}`}
                >
                  {lang.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <div className={`relative ${className}`} ref={root}>
      <button
        ref={button}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`${label}: ${selectorLanguages.find((l) => l.code === locale)?.label}`}
        className="focus-ring inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg px-2 text-sm font-semibold text-[var(--text-body)] transition-colors hover:bg-[var(--bg-canvas-subtle)] hover:text-[var(--text-ink)]"
      >
        <Globe className="h-5 w-5" aria-hidden="true" />
        <span>{locale.toUpperCase()}</span>
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {isOpen && (
        <ul className="menu-drop absolute right-0 z-50 mt-2 w-48 rounded-xl border border-[var(--border-hairline-strong)] bg-[var(--bg-canvas-elevated)] p-1.5 shadow-[var(--shadow-floating)]">
          {selectorLanguages.map((lang) => {
            const selected = lang.code === locale;
            return (
              <li key={lang.code}>
                <Link
                  href={translatePath(pathname, lang.code as Locale)}
                  hrefLang={lang.code}
                  aria-current={selected ? 'true' : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`focus-ring flex items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-[var(--bg-canvas-subtle)] ${selected ? 'font-semibold text-[var(--text-ink)]' : 'text-[var(--text-body)]'}`}
                >
                  {lang.label}
                  {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
