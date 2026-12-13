import Link from 'next/link';
import SocialLinks from './social-links';
import { site } from '@/content/site';

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line px-6 py-8 md:px-12">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href={site.contactPath}
            className="text-sm font-medium text-muted transition hover:text-accent"
          >
            Get in touch
          </Link>
          <p className="mt-1 text-xs text-faint">
            &copy; {new Date().getFullYear()} {site.name}
          </p>
        </div>
        <div className="md:hidden">
          <SocialLinks size="sm" />
        </div>
      </div>
    </footer>
  );
}
