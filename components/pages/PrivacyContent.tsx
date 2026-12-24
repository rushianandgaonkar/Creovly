'use client';

import React from 'react';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ConsentSettings from '@/components/privacy/ConsentSettings';
import { useI18n, LocalizedLink } from '@/lib/i18n';

export default function PrivacyContent() {
  const { t } = useI18n();
  const privacy = t.pages.privacy;
  const sections = privacy.sections;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: privacy.heading }]} />

      <PageHero className="mb-4">
        <h1 className="t-page">
          {privacy.heading}
        </h1>
        <p className="mt-3 max-w-[66ch] text-base text-[var(--text-body)] sm:text-lg">{privacy.subheading}</p>
        <p className="mt-4 text-sm text-[var(--text-body)]">{privacy.lastUpdated}</p>
      </PageHero>

      <div>
        {/* Core Architecture */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.clientSideTitle}</h2></div>
          <div className="doc-body doc-prose">
          <p>{sections.clientSideBody}</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>{sections.clientSideItem1}</li>
            <li>{sections.clientSideItem2}</li>
            <li>{sections.clientSideItem3}</li>
            <li>{sections.clientSideItem4}</li>
          </ul>
        </div>
        </section>

        {/* Information We Collect */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.dataCollectTitle}</h2></div>
          <div className="doc-body doc-prose"><p>
            <strong>{sections.noAccountHeading}</strong> {sections.noAccountBody}
          </p>
          <p>
            <strong>{sections.contactCommsHeading}</strong> {sections.contactCommsBody}
          </p>
        </div>
        </section>

        {/* Local Storage Inventory */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.storageTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.storageDescription}</p>
          <div className="space-y-3">
            <div className="space-y-1">
              <span className="font-mono text-sm font-semibold break-all text-[var(--text-ink)]">
                {sections.storageKeys.studioDraftKey}
              </span>
              <p className="text-[var(--text-body)]">
                {sections.storageKeys.studioDraftDesc}
              </p>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <span className="font-mono text-sm font-semibold break-all text-[var(--text-ink)]">
                {sections.storageKeys.checklistKey}
              </span>
              <p className="text-[var(--text-body)]">
                {sections.storageKeys.checklistDesc}
              </p>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <span className="font-mono text-sm font-semibold break-all text-[var(--text-ink)]">
                {sections.storageKeys.themeKey}
              </span>
              <p className="text-[var(--text-body)]">
                {sections.storageKeys.themeDesc}
              </p>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <span className="font-mono text-sm font-semibold break-all text-[var(--text-ink)]">
                {sections.storageKeys.analyticsConsentKey}
              </span>
              <p className="text-[var(--text-body)]">
                {sections.storageKeys.analyticsConsentDesc}
              </p>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <span className="font-mono text-sm font-semibold break-all text-[var(--text-ink)]">
                {sections.storageKeys.channelFavoritesKey}
              </span>
              <p className="text-[var(--text-body)]">
                {sections.storageKeys.channelFavoritesDesc}
              </p>
            </div>
          </div>
        </div>
        </section>

        {/* Analytics & Cookies Controls */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.analyticsTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.analyticsBody}</p>
          <p>
            {sections.optOutPrefix}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link focus-ring rounded"
            >
              {sections.optOutLinkText}
            </a>
            {sections.optOutSuffix}
          </p>
          <div className="pt-2">
            <ConsentSettings />
          </div>
        </div>
        </section>

        {/* Advertising & Third-Party Cookies */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.advertisingTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.advertisingBody}</p>
          <p>
            {sections.advertisingOptOutPrefix}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link focus-ring rounded"
            >
              {sections.advertisingOptOutGoogle}
            </a>
            {sections.advertisingOptOutMid}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link focus-ring rounded"
            >
              {sections.advertisingOptOutAboutAds}
            </a>
            {sections.advertisingOptOutSuffix}
          </p>
        </div>
        </section>

        {/* Data Retention & Your Privacy Rights */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.rightsTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.rightsRetention}</p>
          <p>{sections.rightsList}</p>
        </div>
        </section>

        {/* Third-Party Links & Disclaimers */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.platformTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.platformBody}</p>
        </div>
        </section>

        {/* Contact Information */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.contactTitle}</h2></div>
          <div className="doc-body doc-prose"><p>
            {sections.contactBodyPrefix}
            <a href="mailto:support@creovly.com" className="text-link focus-ring rounded">
              support@creovly.com
            </a>
            {sections.contactBodyMid}
            <LocalizedLink href="/contact" className="text-link focus-ring rounded">
              {sections.contactFormLink}
            </LocalizedLink>
            .
          </p>
        </div>
        </section>
      </div>
    </div>
  );
}
