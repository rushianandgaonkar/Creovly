'use client';

import React from 'react';
import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { useI18n, LocalizedLink } from '@/lib/i18n';

export default function TermsContent() {
  const { t } = useI18n();
  const terms = t.pages.terms;
  const sections = terms.sections;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: terms.heading }]} />

      <PageHero className="mb-4">
        <h1 className="t-page">
          {terms.heading}
        </h1>
        <p className="mt-3 max-w-[66ch] text-base text-[var(--text-body)] sm:text-lg">{terms.subheading}</p>
        <p className="mt-4 text-sm text-[var(--text-body)]">{terms.lastUpdated}</p>
      </PageHero>

      <div>
        {/* Purpose */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.purposeTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.purposeBody}</p>
        </div>
        </section>

        {/* Intellectual Property */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.ipTitle}</h2></div>
          <div className="doc-body doc-prose"><p>
            <strong>{sections.ipOwnershipHeading}</strong> {sections.ipOwnershipBody}
          </p>
          <p>{sections.ipProcessingBody}</p>
        </div>
        </section>

        {/* Disclaimers & Mathematical Scenarios */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.disclaimerTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.disclaimerBody}</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>{sections.disclaimerItem1}</li>
            <li>{sections.disclaimerItem2}</li>
            <li>{sections.disclaimerItem3}</li>
          </ul>
        </div>
        </section>

        {/* Platform Trademark Notice */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.trademarksTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.trademarksBody1}</p>
          <p>
            {sections.trademarksBody2}
          </p>
        </div>
        </section>

        {/* Limitation of Liability */}
        <section className="doc-section is-tight">
          <div className="doc-head"><h2 className="t-title">{sections.liabilityTitle}</h2></div>
          <div className="doc-body doc-prose"><p>{sections.liabilityBody}</p>
        </div>
        </section>

        {/* Contact */}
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
