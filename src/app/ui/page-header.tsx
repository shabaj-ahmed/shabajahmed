/** Consistent page title block. Used at the top of every top-level page. */
export default function PageHeader({
  title,
  lead,
}: {
  title: string;
  lead?: string;
}) {
  return (
    <header className="mb-10">
      <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
      {lead ? (
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          {lead}
        </p>
      ) : null}
    </header>
  );
}
