import Link from 'next/link';
import Chip from './chip';
import { displayDate, getProjectEntry } from '@/content/projects';

/**
 * Wrapper for a project write-up.
 *
 * The title, date, tags, tech and repository link all come from
 * src/content/projects.ts, so a write-up never restates its own metadata.
 * edit the entry there and this header follows.
 *
 * Children are the hand-written prose, styled by `.prose-dark` in globals.css.
 */
export default function ProjectPage({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const project = getProjectEntry(slug);

  if (!project) {
    throw new Error(
      `No metadata found for "${slug}". Add it to tsxProjects in ` +
        `src/content/projects.ts, or add frontmatter to ` +
        `src/content/projects/${slug}.mdx.`,
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 md:px-12 md:py-14">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition hover:text-accent"
      >
        &larr; Projects
      </Link>

      <header className="mt-6 border-b border-line pb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>

        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] text-faint">
          <span>{displayDate(project)}</span>
          {project.status ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </>
          ) : null}
          {project.award ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-accent-strong">{project.award}</span>
            </>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Chip key={tag} tone="accent">
              {tag}
            </Chip>
          ))}
          {project.tech.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>

        {project.repo || project.link ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-line-strong px-3.5 py-2 text-[13px] font-semibold text-ink transition hover:border-accent hover:text-accent-strong"
              >
                View on GitHub &#8599;
              </a>
            ) : null}
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-line-strong px-3.5 py-2 text-[13px] font-semibold text-ink transition hover:border-accent hover:text-accent-strong"
              >
                Visit &#8599;
              </a>
            ) : null}
          </div>
        ) : null}
      </header>

      <article className="prose-dark mt-10">{children}</article>
    </div>
  );
}
