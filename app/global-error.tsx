'use client';

import './globals.css';

/** Replaces the root layout, so it brings its own document and stylesheet. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body className="justify-center p-6">
        <main data-cat="publishing" className="page-hero cat-field mx-auto w-full max-w-2xl">
          <h1 className="t-page">Creovly could not load</h1>
          <p className="mt-3 text-lg">A critical error stopped this page from rendering.</p>
          <button type="button" onClick={() => reset()} className="focus-ring mt-6 h-12 cursor-pointer rounded-lg bg-[var(--brand-primary)] px-6 text-base font-semibold text-[var(--brand-on-primary)] hover:bg-[var(--brand-primary-hover)]">
            Reload page
          </button>
        </main>
      </body>
    </html>
  );
}
