'use client';

import PageHero from '@/components/ui/PageHero';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ContactForm from '@/components/contact/ContactForm';
import { useI18n } from '@/lib/i18n';

const email = 'support@creovly.com';

export default function ContactContent() {
  const { t } = useI18n();
  const contact = t.pages.contact;
  const sidebar = contact.sidebar;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <Breadcrumbs items={[{ label: contact.heading }]} />

      <PageHero className="mb-10 sm:mb-14">
        <h1 className="t-page">{contact.heading}</h1>
        <p className="mt-3 max-w-[62ch] text-base text-[var(--text-body)] sm:text-lg">
          {contact.subheading}{' '}
          <a href={`mailto:${email}`} className="focus-ring rounded font-semibold text-[var(--text-ink)] underline underline-offset-4">{email}</a>.
        </p>
      </PageHero>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <ContactForm />
        <div className="space-y-8 text-base text-[var(--text-body)]">
          <section className="border-t border-[var(--border-hairline-strong)] pt-5">
            <h2 className="t-title text-[var(--text-ink)]">{sidebar.directTitle}</h2>
            <p className="mt-2">{sidebar.directBody}</p>
            <p className="mt-2"><a href={`mailto:${email}`} className="text-link focus-ring rounded">{email}</a></p>
          </section>
          <section className="border-t border-[var(--border-hairline-strong)] pt-5">
            <h2 className="t-title text-[var(--text-ink)]">{sidebar.featuresTitle}</h2>
            <p className="mt-2">{sidebar.featuresBody}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
