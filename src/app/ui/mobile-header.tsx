import Link from 'next/link';
import Image from 'next/image';
import NavLinks from './nav-links';
import { site } from '@/content/site';

/** Mobile top bar. Replaces the sidebar below the md breakpoint. */
export default function MobileHeader({ showArticles }: { showArticles: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/profile_picture.jpg"
            alt=""
            width={72}
            height={72}
            className="h-9 w-9 rounded-full object-cover ring-1 ring-line-strong"
          />
          <span className="text-sm font-semibold text-ink">
            {site.name}
          </span>
        </Link>
      </div>
      {/* One row, no scrolling: each item takes an equal share of the width,
          and the labels drop to icons alone below ~380px. Nothing is ever
          hidden off-screen. */}
      <nav className="flex gap-1 px-3 pb-2.5">
        <NavLinks layout="bar" showArticles={showArticles} />
      </nav>
    </header>
  );
}
