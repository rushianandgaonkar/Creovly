'use client';

import { Mail } from 'lucide-react';
import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import { useI18n } from '@/lib/i18n';

export default function ContactForm() {
  const { t } = useI18n();
  const contact = t.pages.contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    channel: '',
    subject: 'Feedback',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const subjectLine = `[Creovly ${formData.subject}] from ${formData.name || 'Creator'}${formData.channel ? ` (${formData.channel})` : ''}`;
  const bodyText = `Hi Creovly Support Team,\n\nName: ${formData.name}\nEmail: ${formData.email}\nChannel: ${formData.channel || 'N/A'}\nTopic: ${formData.subject}\n\nMessage:\n${formData.message}\n\n---\nSent via creovly.com/contact`;
  const mailtoUrl = `mailto:support@creovly.com?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Client-side validations
    if (!formData.name.trim()) {
      setErrorMsg(contact.errors.nameRequired);
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg(contact.errors.emailValid);
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setErrorMsg(contact.errors.messageMin);
      return;
    }

    // Direct client dispatch to user's mail client (zero local storage, zero web database)
    try {
      window.location.href = mailtoUrl;
    } catch (_) {
      // In case browser blocks navigation, the submitted state provides a direct link
    }

    setStatus('submitted');
  };

  const handleCopy = () => {
    const textToCopy = `To: support@creovly.com\nSubject: ${subjectLine}\n\n${bodyText}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  if (status === 'submitted') {
    return (
      <div role="status" className="rounded-xl bg-[var(--bg-canvas-subtle)] p-6 sm:p-8">
        <Mail className="h-6 w-6" aria-hidden="true" />
        <h3 className="t-title mt-4">{contact.form.submittedHeading}</h3>
        <p className="mt-2 max-w-[52ch] text-base text-[var(--text-body)]">
          {contact.form.submittedBody} <strong className="text-[var(--text-ink)]">support@creovly.com</strong>.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={mailtoUrl}
            className="focus-ring inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--brand-primary)] text-[var(--brand-on-primary)] px-4 py-2.5 text-sm font-semibold hover:bg-[var(--brand-primary-hover)]"
          >
            {contact.form.launchEmailApp}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="focus-ring inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-control)] px-4 py-2.5 text-sm font-semibold text-[var(--text-ink)] hover:bg-[var(--bg-canvas-inset)]"
          >
            {copied ? contact.form.copiedNotification : contact.form.buttonCopy}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errorMsg && (
        <div role="alert" className="rounded-lg border border-[var(--state-error-border)] bg-[var(--state-error-bg)] p-3.5 text-base font-medium text-[var(--state-error-text)]">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="name" className="block text-sm font-semibold text-[var(--text-ink)]">
            {contact.form.nameLabel} <span className="text-[var(--state-error-text)]">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={contact.form.namePlaceholder}
            className="focus-ring min-h-11 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas-elevated)] px-3.5 py-2.5 text-base text-[var(--text-ink)] placeholder:text-[var(--text-muted)]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-sm font-semibold text-[var(--text-ink)]">
            {contact.form.emailLabel} <span className="text-[var(--state-error-text)]">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={contact.form.emailPlaceholder}
            className="focus-ring min-h-11 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas-elevated)] px-3.5 py-2.5 text-base text-[var(--text-ink)] placeholder:text-[var(--text-muted)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="channel" className="block text-sm font-semibold text-[var(--text-ink)]">
            {contact.form.channelLabel}
          </label>
          <input
            type="text"
            id="channel"
            name="channel"
            value={formData.channel}
            onChange={handleChange}
            placeholder={contact.form.channelPlaceholder}
            className="focus-ring min-h-11 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas-elevated)] px-3.5 py-2.5 text-base text-[var(--text-ink)] placeholder:text-[var(--text-muted)]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="subject" className="block text-sm font-semibold text-[var(--text-ink)]">
            {contact.form.topicLabel}
          </label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="focus-ring min-h-11 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas-elevated)] px-3.5 py-2.5 text-base text-[var(--text-ink)] placeholder:text-[var(--text-muted)]"
          >
            <option value="Feedback">{contact.form.topics.feedback}</option>
            <option value="Bug">{contact.form.topics.bug}</option>
            <option value="Feature">{contact.form.topics.feature}</option>
            <option value="Partnership">{contact.form.topics.partnership}</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-sm font-semibold text-[var(--text-ink)]">
          {contact.form.messageLabel} <span className="text-[var(--state-error-text)]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder={contact.form.messagePlaceholder}
          className="focus-ring min-h-11 w-full rounded-lg border border-[var(--border-control)] bg-[var(--bg-canvas-elevated)] px-3.5 py-2.5 text-base text-[var(--text-ink)] placeholder:text-[var(--text-muted)]"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <Button type="submit" variant="primary" size="md" className="shrink-0">
          {contact.form.buttonSubmit}
        </Button>
        <span className="text-sm text-[var(--text-muted)]">
          {contact.form.privacyNote}
        </span>
      </div>
    </form>
  );
}
