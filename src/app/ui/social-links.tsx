import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import { socials } from '@/content/site';

/**
 * The icon files are black line art on transparent backgrounds, which is
 * invisible against the dark theme. `invert` flips them to white without
 * touching the artwork, so the shapes stay exactly right. They sit at 70%
 * opacity to match the muted text around them, and go full white on hover.
 */
export default function SocialLinks({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const px = size === 'sm' ? 'h-[18px] w-[18px]' : 'h-5 w-5';

  return (
    <div className="flex items-center gap-1">
      {socials.map((s) => (
        <Link
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.name}
          title={s.name}
          className="group rounded-lg p-2 transition-colors hover:bg-raised"
        >
          <Image
            src={s.icon}
            alt=""
            width={64}
            height={64}
            // `invert` is Tailwind's own filter utility. An arbitrary
            // [filter:invert(1)] compiles to filter:invert() here and silently
            // does nothing, so use the real utility.
            className={clsx(
              px,
              'object-contain opacity-70 transition group-hover:opacity-100',
              'invert',
            )}
          />
        </Link>
      ))}
    </div>
  );
}
