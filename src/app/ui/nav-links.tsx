'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import {
  HomeIcon,
  RectangleStackIcon,
  PencilSquareIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/outline';

const ALL_LINKS = [
  { name: 'Home', href: '/', icon: HomeIcon },
  { name: 'Projects', href: '/projects', icon: RectangleStackIcon },
  { name: 'Articles', href: '/articles', icon: PencilSquareIcon },
  { name: 'Experience', href: '/experience', icon: BriefcaseIcon },
];

export default function NavLinks({
  layout = 'sidebar',
  showArticles = true,
}: {
  layout?: 'sidebar' | 'bar';
  /** Hidden until there is at least one published article. */
  showArticles?: boolean;
}) {
  const pathname = usePathname();
  const links = ALL_LINKS.filter(
    (l) => l.href !== '/articles' || showArticles,
  );

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        // Sub-pages such as /projects/photo-album keep "Projects" highlighted.
        const isActive =
          link.href === '/'
            ? pathname === '/'
            : pathname === link.href || pathname.startsWith(`${link.href}/`);

        return (
          <Link
            key={link.name}
            href={link.href}
            aria-current={isActive ? 'page' : undefined}
            // The bar variant is a title on very narrow screens, where the
            // label is hidden and only the icon shows.
            title={layout === 'bar' ? link.name : undefined}
            className={clsx(
              'flex items-center gap-2 rounded-lg font-medium transition-colors',
              layout === 'sidebar'
                ? 'px-3 py-2.5 text-sm'
                : // Each item takes an equal share of the row, so four fit
                  // without scrolling at any phone width.
                  'flex-1 justify-center px-2 py-2 text-[13px]',
              isActive
                ? 'bg-accent-dim text-accent-strong'
                : 'text-muted hover:bg-raised hover:text-ink',
            )}
          >
            <LinkIcon className={layout === 'sidebar' ? 'w-5' : 'w-[18px] shrink-0'} />
            <span
              className={clsx(
                layout === 'bar' &&
                  // Below ~380px the labels are dropped and the icons alone
                  // carry the navigation, rather than letting the row scroll.
                  'hidden min-[380px]:inline',
              )}
            >
              {link.name}
            </span>
          </Link>
        );
      })}
    </>
  );
}
