import type { Metadata } from 'next';
import Link from 'next/link';
import MdxContent from '@/app/ui/mdx-content';
import Chip from '@/app/ui/chip';
import { getArticle, articleSlugs } from '@/content/mdx';
import { formatDate } from '@/content/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  // Drafts included, so you can preview one at its URL before publishing.
  return articleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = getArticle(slug);
  return {
    title: meta.title,
    description: meta.summary,
    // Drafts are unlisted; keep them out of search results too.
    ...(meta.draft ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: 'article',
      title: meta.title,
      description: meta.summary,
      publishedTime: meta.date,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { meta, body } = getArticle(slug);

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 md:px-12 md:py-14">
      <Link
        href="/articles"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition hover:text-accent"
      >
        &larr; Articles
      </Link>

      <header className="mt-6 border-b border-line pb-8">
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-faint">
          <Chip tone="accent">{meta.kind}</Chip>
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          {meta.summary}
        </p>
      </header>

      <article className="prose-dark mt-10">
        <MdxContent source={body} />
      </article>
    </div>
  );
}
