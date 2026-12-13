/** Standard content width and padding for every page. */
export default function PageShell({
  children,
  width = 'default',
}: {
  children: React.ReactNode;
  width?: 'default' | 'wide';
}) {
  return (
    <div
      className={
        width === 'wide'
          ? 'mx-auto max-w-5xl px-6 py-10 md:px-12 md:py-14'
          : 'mx-auto max-w-3xl px-6 py-10 md:px-12 md:py-14'
      }
    >
      {children}
    </div>
  );
}
