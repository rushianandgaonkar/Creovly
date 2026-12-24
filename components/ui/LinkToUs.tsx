'use client';

import React, { useState } from 'react';
import Wordmark from '@/components/ui/Wordmark';
import Button from '@/components/ui/Button';

export default function LinkToUs() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    } catch {
      // Fallback if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    }
  };

  const snippets = [
    {
      id: 'html-text',
      title: 'Standard HTML Text Link',
      description:
        'Recommended for editorial articles, tutorials, and creator resource directories.',
      code: '<a href="https://creovly.com" target="_blank" rel="noopener">Creovly</a>',
    },
    {
      id: 'markdown',
      title: 'Markdown Link',
      description:
        'Standard voluntary markdown link for GitHub READMEs, Substack newsletters, and creator documentation.',
      code: '[Creovly](https://creovly.com)',
    },
    {
      id: 'html-badge',
      title: 'Branded Dark Badge',
      description:
        'Visual badge styled with Creovly identity for creator toolkits, curated tool roundups, and standalone resource pages. Distributed embeds include rel="nofollow" per search engine guidelines. Never place as a sitewide footer embed.',
      code: '<a href="https://creovly.com" target="_blank" rel="nofollow noopener" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;background:#1a1714;color:#ffffff;border-radius:6px;text-decoration:none;font-family:system-ui,-apple-system,sans-serif;font-size:12px;font-weight:600;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#c2410c;"></span>Creovly</a>',
    },
  ];

  return (
    <section id="media-kit" className="doc-section scroll-mt-20" aria-labelledby="media-kit-heading">
      <div className="doc-head">
        <h2 id="media-kit-heading" className="t-section">Media Kit &amp; Brand Assets</h2>
      </div>
      <div className="doc-body">
        <div className="doc-prose">
          <p>Writing about Creovly, YouTube optimization, or creator tools? You are welcome to reference Creovly, link to our platform, and use our official brand marks. Below you will find vector logos, voluntary editorial linking snippets, and usage guidelines.</p>
          <h3 className="t-title text-[var(--text-ink)]">Voluntary &amp; Independent Attribution Notice</h3>
          <p>Linking to Creovly is completely optional and voluntary. Creovly never requires, requests, or solicits links, and we never participate in paid link placements, private link networks, or reciprocal link exchanges. Creators and publications are free to cite Creovly at their sole discretion.</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-y border-[var(--border-hairline)] py-6">
          <div>
            <h3 className="sr-only">Official Logo &amp; Brand Mark</h3>
            <Wordmark size="md" />
            <p className="mt-2 text-base text-[var(--text-body)]">Vector SVG and 512 × 512 PNG</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[['/favicon.svg', 'creovly-logo.svg', 'Download SVG'], ['/web-app-manifest-512x512.png', 'creovly-mark-512x512.png', 'Download PNG']].map(([href, name, label]) => (
              <a key={href} href={href} download={name} className="focus-ring inline-flex h-11 items-center rounded-lg border border-[var(--border-control)] px-4 text-sm font-semibold transition-colors hover:border-[var(--text-ink)] hover:bg-[var(--bg-canvas-subtle)]">{label}</a>
            ))}
          </div>
        </div>

        {snippets.map((snippet) => (
          <div key={snippet.id} className="border-b border-[var(--border-hairline)] py-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-[56ch]">
                <h3 className="text-lg font-bold">{snippet.title}</h3>
                <p className="mt-1 text-base text-[var(--text-body)]">{snippet.description}</p>
              </div>
              <Button variant="outline" className="shrink-0" onClick={() => copyToClipboard(snippet.code, snippet.id)}>
                {copiedKey === snippet.id ? 'Copied' : 'Copy snippet'}
              </Button>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-[var(--bg-canvas-subtle)] p-4 font-mono text-sm break-all whitespace-pre-wrap select-all"><code>{snippet.code}</code></pre>
          </div>
        ))}
      </div>
    </section>
  );
}

// Alias for backwards compatibility
export { LinkToUs as MediaKit };
