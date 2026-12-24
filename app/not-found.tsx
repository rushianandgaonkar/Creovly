import Link from 'next/link';
import Button from '@/components/ui/Button';

export const metadata = {
  title: '404 — Page Not Found',
  description: 'The requested page or creator tool could not be found.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div data-cat="publishing" className="page-hero cat-field">
        <h1 className="t-display">Page not found</h1>
        <p className="t-lead mt-5 max-w-[48ch]">The creator tool, guide, or page you are looking for doesn’t exist or may have been moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/tools" size="lg">Explore All Tools</Button>
          <Button href="/" variant="outline" size="lg">Return to Home</Button>
        </div>
      </div>
      <p className="mt-8 text-base text-[var(--text-body)]">
        Need help finding something? <Link href="/contact" className="text-link focus-ring rounded">Contact support</Link>
      </p>
    </div>
  );
}
