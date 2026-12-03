'use client';

import React from 'react';
import PageHero from '@/components/ui/PageHero';
import Button from '@/components/ui/Button';
import SpotlightCard from '@/components/ui/SpotlightCard';
import LinkToUs from '@/components/ui/LinkToUs';
import { useI18n, LocalizedLink } from '@/lib/i18n';
import { toolRegistry } from '@/config/site';
import { developer } from '@/config/developer';

const toolCount = toolRegistry.filter((tool) => tool.status === 'available').length;

// Simple Icons paths (24×24), keyed by the link labels in config/developer.ts.
const socialIcons: Record<string, string> = {
  GitHub:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  LinkedIn:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  'X (Twitter)':
    'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
};

const h2 = 'text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-ink)]';
const h2Card = 'text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-ink)]';
const body = 'text-sm sm:text-base text-[var(--text-body)] leading-relaxed';
const panel = 'p-6 sm:p-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas-elevated)]';
const inlineLink = 'font-medium text-[var(--brand-accent-deep)] underline underline-offset-2 hover:no-underline';

export default function AboutContent() {
  const { t, translateHref } = useI18n();
  const about = t.pages.about;
  const s = about.sections;
  const withName = (text: string) => text.replace('{name}', developer.name);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-6">
        <LocalizedLink href="/" className="hover:text-[var(--text-ink)] transition-colors">
          {t.tools.shell.breadcrumbHome}
        </LocalizedLink>
        <span aria-hidden="true" className="text-[var(--text-faint)]">/</span>
        <span className="text-[var(--text-ink)] font-semibold" aria-current="page">
          {about.breadcrumb}
        </span>
      </nav>

      {/* About Creovly + at a glance */}
      <PageHero tone="violet" className="mb-16">
        <span className="inline-flex items-center px-2.5 py-1 mb-3 rounded-md text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas-elevated)] text-[var(--text-ink)]">
          {about.heroChip}
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-ink)] leading-tight">
          {about.heading}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-body)] leading-relaxed">{about.subheading}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={translateHref('/tools')}>{about.buttonTools}</Button>
          <Button href={translateHref('/studio')} variant="outline">{about.buttonStudio}</Button>
        </div>
        <ul
          aria-label={about.glanceLabel}
          className="mt-8 pt-5 border-t border-[var(--border-hairline-subtle)] flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[var(--text-ink)]"
        >
          {[about.glanceTools.replace('{count}', String(toolCount)), about.glancePrice, about.glanceAccount].map((item) => (
            <li key={item} className="inline-flex items-center gap-2">
              <svg aria-hidden="true" className="w-4 h-4 text-[var(--state-success)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="space-y-16 sm:space-y-20">
        <section aria-labelledby="about-mission" className="max-w-3xl space-y-4">
          <h2 id="about-mission" className={h2}>{s.missionTitle}</h2>
          <p className={body}>{s.missionBody}</p>
          <p className={body}>{s.audienceBody}</p>
        </section>

        <section aria-labelledby="about-principles" className="space-y-6">
          <h2 id="about-principles" className={h2}>{s.principlesTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {s.principles.map((principle) => (
              <SpotlightCard key={principle.title} className="p-6 space-y-2">
                <h3 className="text-base font-semibold text-[var(--text-ink)]">{principle.title}</h3>
                <p className="text-sm text-[var(--text-body)] leading-relaxed">{principle.body}</p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-developer" className="space-y-6">
          <h2 id="about-developer" className={h2}>{s.developerTitle}</h2>
          <div className={`${panel} grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 md:gap-10 items-center`}>
            {/* Plain img: the site is a static export, so sizes are pre-generated in public/images/team. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={developer.portrait.src}
              srcSet={`${developer.portrait.srcSmall} 320w, ${developer.portrait.src} 640w`}
              sizes="(min-width: 768px) 240px, 200px"
              width={developer.portrait.width}
              height={developer.portrait.height}
              alt={withName(s.portraitAlt)}
              loading="lazy"
              decoding="async"
              className="w-[200px] md:w-[240px] aspect-square h-auto rounded-2xl border border-[var(--border-hairline)] object-cover"
            />
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-[var(--text-ink)]">{developer.name}</h3>
              <p className="text-sm font-medium text-[var(--text-muted)]">{s.developerRole}</p>
              <p className={body}>{withName(s.developerBio)}</p>
              <ul aria-label={withName(s.developerLinksLabel)} className="flex flex-wrap gap-2 pt-2">
                {developer.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-2 h-10 px-4 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas-elevated)] text-sm font-medium text-[var(--text-ink)] hover:border-[var(--border-hairline-strong)] hover:bg-[var(--bg-canvas-subtle)] transition-colors"
                    >
                      <svg aria-hidden="true" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <path d={socialIcons[link.label]} />
                      </svg>
                      {link.label}
                      <span className="sr-only">{s.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section aria-labelledby="about-free" className={`${panel} space-y-3`}>
            <h2 id="about-free" className={h2Card}>{s.freeTitle}</h2>
            <p className="text-sm text-[var(--text-body)] leading-relaxed">{s.freeBody}</p>
          </section>
          <section aria-labelledby="about-quality" className={`${panel} space-y-3`}>
            <h2 id="about-quality" className={h2Card}>{s.qualityTitle}</h2>
            <p className="text-sm text-[var(--text-body)] leading-relaxed">{s.qualityBody}</p>
            <p className="text-sm text-[var(--text-body)] leading-relaxed">{s.qualityCorrections}</p>
            <LocalizedLink href="/guides" className={`inline-block text-sm ${inlineLink}`}>
              {s.qualityGuidesLink}
            </LocalizedLink>
          </section>
        </div>

        <section aria-labelledby="about-independence" className="max-w-3xl space-y-4">
          <h2 id="about-independence" className={h2}>{s.independenceTitle}</h2>
          <p className={body}>{s.independenceBody}</p>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
            {s.attributionBody}{' '}
            <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer" className={inlineLink}>
              {s.attributionWikimediaLabel}
            </a>{' '}
            &bull;{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className={inlineLink}>
              {s.attributionLicenseLabel}
            </a>
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <LocalizedLink href="/privacy" className={inlineLink}>{s.privacyLink}</LocalizedLink>
            <LocalizedLink href="/terms" className={inlineLink}>{s.termsLink}</LocalizedLink>
            <LocalizedLink href="/contact" className={inlineLink}>{s.contactLink}</LocalizedLink>
          </p>
        </section>

        {/* Media kit keeps its #media-kit anchor for the /press and /media-kit redirects. */}
        <LinkToUs />

        <section
          aria-labelledby="about-feedback"
          className={`${panel} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6`}
        >
          <div className="space-y-2 max-w-xl">
            <h2 id="about-feedback" className={h2Card}>{s.feedbackTitle}</h2>
            <p className="text-sm text-[var(--text-body)] leading-relaxed">{s.feedbackBody}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button href={translateHref('/contact')} variant="outline">{s.feedbackButton}</Button>
            <Button href={translateHref('/tools')}>{about.buttonTools}</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
