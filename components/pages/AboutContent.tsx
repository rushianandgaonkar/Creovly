'use client';

import React from 'react';
import PageHero from '@/components/ui/PageHero';
import Button from '@/components/ui/Button';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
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
  X:
    'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
};

export default function AboutContent() {
  const { t, translateHref } = useI18n();
  const about = t.pages.about;
  const s = about.sections;
  const withName = (text: string) => text.replace('{name}', developer.name);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: about.breadcrumb }]} />

      <PageHero className="mb-6 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end">
        <div>
          <h1 className="t-page">{about.heading}</h1>
          <p className="mt-4 max-w-[62ch] text-base text-[var(--text-body)] sm:text-lg">{about.subheading}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={translateHref('/tools')} size="lg">{about.buttonTools}</Button>
            <Button href={translateHref('/studio')} size="lg" variant="outline">{about.buttonStudio}</Button>
          </div>
        </div>
        <ul aria-label={about.glanceLabel} className="text-lg font-semibold">
          {[about.glanceTools.replace('{count}', String(toolCount)), about.glancePrice, about.glanceAccount].map((item) => (
            <li key={item} className="border-t border-[var(--field-rule)] py-2.5">{item}</li>
          ))}
        </ul>
      </PageHero>

      <section aria-labelledby="about-mission" className="doc-section border-t-0">
        <div className="doc-head"><h2 id="about-mission" className="t-section">{s.missionTitle}</h2></div>
        <div className="doc-body doc-prose text-lg"><p>{s.missionBody}</p><p>{s.audienceBody}</p></div>
      </section>

      <section aria-labelledby="about-principles" className="doc-section">
        <div className="doc-head"><h2 id="about-principles" className="t-section">{s.principlesTitle}</h2></div>
        <ul className="doc-body grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {s.principles.map((principle) => (
            <li key={principle.title}>
              <h3 className="t-title">{principle.title}</h3>
              <p className="mt-2 text-base text-[var(--text-body)]">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-developer" className="doc-section">
        <div className="doc-head"><h2 id="about-developer" className="t-section">{s.developerTitle}</h2></div>
        <div className="doc-body grid items-start gap-8 sm:grid-cols-[15rem_minmax(0,1fr)]">
          {/* Plain img: the site is a static export, so sizes are pre-generated in public/images/team. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={developer.portrait.src}
            srcSet={`${developer.portrait.srcSmall} 320w, ${developer.portrait.src} 640w`}
            sizes="240px"
            width={developer.portrait.width}
            height={developer.portrait.height}
            alt={withName(s.portraitAlt)}
            loading="lazy"
            decoding="async"
            className="aspect-square h-auto w-full max-w-60 rounded-xl object-cover"
          />
          <div>
            <h3 className="t-title text-2xl">{developer.name}</h3>
            <p className="mt-1 text-base text-[var(--text-muted)]">{s.developerRole}</p>
            <p className="mt-3 text-base text-[var(--text-body)]">{withName(s.developerBio)}</p>
            <ul aria-label={withName(s.developerLinksLabel)} className="mt-5 flex flex-wrap gap-2">
              {developer.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--border-control)] px-4 text-sm font-semibold transition-colors hover:border-[var(--text-ink)] hover:bg-[var(--bg-canvas-subtle)]">
                    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d={socialIcons[link.label]} /></svg>
                    {link.label}
                    <span className="sr-only">{s.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-free" className="doc-section">
        <div className="doc-head"><h2 id="about-free" className="t-section">{s.freeTitle}</h2></div>
        <div className="doc-body doc-prose"><p>{s.freeBody}</p></div>
      </section>

      <section aria-labelledby="about-quality" className="doc-section">
        <div className="doc-head"><h2 id="about-quality" className="t-section">{s.qualityTitle}</h2></div>
        <div className="doc-body doc-prose">
          <p>{s.qualityBody}</p>
          <p>{s.qualityCorrections}</p>
          <p><LocalizedLink href="/guides" className="text-link focus-ring rounded">{s.qualityGuidesLink}</LocalizedLink></p>
        </div>
      </section>

      <section aria-labelledby="about-independence" className="doc-section">
        <div className="doc-head"><h2 id="about-independence" className="t-section">{s.independenceTitle}</h2></div>
        <div className="doc-body doc-prose">
          <p>{s.independenceBody}</p>
          <p>
            {s.attributionBody}{' '}
            <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer" className="text-link focus-ring rounded">{s.attributionWikimediaLabel}</a>,{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="text-link focus-ring rounded">{s.attributionLicenseLabel}</a>
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <LocalizedLink href="/privacy" className="text-link focus-ring rounded">{s.privacyLink}</LocalizedLink>
            <LocalizedLink href="/terms" className="text-link focus-ring rounded">{s.termsLink}</LocalizedLink>
            <LocalizedLink href="/contact" className="text-link focus-ring rounded">{s.contactLink}</LocalizedLink>
          </p>
        </div>
      </section>

      {/* Media kit keeps its #media-kit anchor for the /press and /media-kit redirects. */}
      <LinkToUs />

      <section aria-labelledby="about-feedback" className="mt-4 flex flex-col items-start justify-between gap-6 rounded-xl bg-[var(--bg-canvas-subtle)] p-6 sm:p-10 lg:flex-row lg:items-center">
        <div>
          <h2 id="about-feedback" className="t-title text-2xl">{s.feedbackTitle}</h2>
          <p className="mt-2 max-w-[56ch] text-base text-[var(--text-body)]">{s.feedbackBody}</p>
        </div>
        <Button href={translateHref('/contact')} size="lg">{s.feedbackButton}</Button>
      </section>
    </div>
  );
}
