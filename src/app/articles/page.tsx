import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '../ui/page-shell';
import PageHeader from '../ui/page-header';
import Chip from '../ui/chip';
import { getArticles } from '@/content/mdx';
import { formatDate } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Book reviews, short essays and notes.',
};

export default function ArticlesPage() {
  const articles = getArticles();

  return (
    <PageShell>
      <PageHeader
        title="Articles"
        lead="Book reviews, short essays and notes on things I have been reading."
      />

      {articles.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line bg-surface p-8 text-center">
          <p className="text-[15px] text-muted">Nothing published yet.</p>
          <p className="mt-2 text-[13px] text-faint">
            Add a markdown file to{' '}
            <code className="rounded border border-line bg-raised px-1.5 py-0.5 text-accent-strong">
              src/content/articles/
            </code>{' '}
            and it appears here.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/articles/${article.slug}`}
                className="group -mx-4 block rounded-xl px-4 py-6 transition hover:bg-surface"
              >
                <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-faint">
                  <Chip>{article.kind}</Chip>
                  <span>{formatDate(article.date)}</span>
                </div>
                <h2 className="mt-2.5 text-[17px] font-semibold text-ink transition group-hover:text-accent-strong">
                  {article.title}
                </h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                  {article.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
