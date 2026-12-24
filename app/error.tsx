'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected error to client console
    console.error('Creovly Application Error:', error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div data-cat="publishing" className="page-hero cat-field">
        <h1 className="t-display">Something went wrong</h1>
        <p className="t-lead mt-5 max-w-[52ch]">This page hit an unexpected error. Try again, or go back to the home page.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" onClick={() => reset()}>Try Again</Button>
          <Button href="/" variant="outline" size="lg">Return to Home</Button>
        </div>
      </div>
      <p className="mt-8 text-base text-[var(--text-body)]">
        If this keeps happening, please <Link href="/contact" className="text-link focus-ring rounded">let our team know</Link>
        {error.digest && <> and include the reference code <code className="font-mono">{error.digest}</code></>}.
      </p>
    </div>
  );
}
