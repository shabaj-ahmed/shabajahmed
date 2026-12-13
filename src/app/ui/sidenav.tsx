import Image from 'next/image';
import Link from 'next/link';
import NavLinks from './nav-links';
import SocialLinks from './social-links';
import { site } from '@/content/site';

/** Desktop sidebar. Fixed to the viewport, hidden below the md breakpoint. */
export default function SideNav({ showArticles }: { showArticles: boolean }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[17rem] flex-col border-r border-line bg-surface md:flex">
      <div className="flex flex-col items-center gap-3 px-6 pt-10 pb-8">
        <Link href="/" className="rounded-full">
          <Image
            src="/profile_picture.jpg"
            alt={site.name}
            width={144}
            height={144}
            priority
            className="h-28 w-28 rounded-full object-cover ring-1 ring-line-strong"
          />
        </Link>
        <div className="text-center">
          <p className="text-[15px] leading-tight font-semibold text-ink">
            {site.name}
          </p>
          <p className="mt-1 text-[13px] text-muted">{site.role}</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1 px-4">
        <NavLinks showArticles={showArticles} />
      </nav>

      <div className="mt-auto border-t border-line px-4 py-5">
        <SocialLinks size="sm" />
      </div>
    </aside>
  );
}
