import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '../ui/page-shell';

export const metadata: Metadata = {
  title: 'Message sent',
  description: 'Thanks for getting in touch.',
  robots: { index: false, follow: false },
};

/** Where the Netlify contact form redirects after a successful submission. */
export default function ThankYouPage() {
  return (
    <PageShell>
      <div className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Message sent
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
          Thanks for getting in touch. I&apos;ll get back to you as soon as I
          can.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent-strong"
          >
            Back to home
          </Link>
          <Link
            href="/projects"
            className="rounded-lg border border-line-strong px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent-strong"
          >
            Browse projects
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
