import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectPage from '@/app/ui/project-page';
import MdxContent from '@/app/ui/mdx-content';
import { getMdxProject, mdxProjectSlugs } from '@/content/mdx';

/**
 * Renders project write-ups written as markdown, from
 * src/content/projects/<slug>.mdx
 *
 * Projects that still have a hand-written TSX page under
 * src/app/projects/<slug>/ are served by that page instead. Next.js matches
 * static route segments before dynamic ones, and `generateStaticParams` below
 * only returns slugs that have a markdown file, so the two never collide.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return mdxProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { meta } = getMdxProject(slug);
  return {
    title: meta.title,
    description: meta.summary,
    // Keep unfinished write-ups out of search results.
    ...(meta.draft ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function MdxProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let body: string;
  try {
    ({ body } = getMdxProject(slug));
  } catch {
    notFound();
  }

  return (
    <ProjectPage slug={slug}>
      <MdxContent source={body} />
    </ProjectPage>
  );
}
