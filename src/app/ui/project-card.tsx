import Link from 'next/link';
import Image from 'next/image';
import Chip from './chip';
import { displayDate, type ProjectEntry } from '@/content/projects';

/**
 * Cards for projects with no image fall back to a tinted panel showing the
 * project initials, so a missing asset never leaves a broken-looking gap.
 */
function initialsOf(title: string) {
  return title
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export default function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition duration-200 hover:border-line-strong hover:shadow-lg hover:shadow-black/30"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-raised">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-dim to-surface">
            <span className="text-3xl font-semibold tracking-tight text-accent/70">
              {initialsOf(project.title)}
            </span>
          </div>
        )}
        {project.award ? (
          <span className="absolute left-3 top-3 rounded-md bg-bg/85 px-2 py-1 text-[11px] font-medium text-accent-strong backdrop-blur-sm">
            {project.award}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2 text-[11px] text-faint">
          <span>{displayDate(project)}</span>
          {project.status ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </>
          ) : null}
        </div>

        <h3 className="text-[15px] leading-snug font-semibold text-ink transition group-hover:text-accent-strong">
          {project.title}
        </h3>

        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted">
          {project.summary}
        </p>

        {project.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
