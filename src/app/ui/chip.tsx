import clsx from 'clsx';

/** Small label used for tags, technologies and status. */
export default function Chip({
  children,
  tone = 'neutral',
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'accent';
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap',
        tone === 'accent'
          ? 'border-accent-dim bg-accent-dim/50 text-accent-strong'
          : 'border-line bg-raised text-muted',
      )}
    >
      {children}
    </span>
  );
}
