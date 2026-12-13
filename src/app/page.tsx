import Link from 'next/link';
import PageShell from './ui/page-shell';
import ProjectCard from './ui/project-card';
import Chip from './ui/chip';
import SocialLinks from './ui/social-links';
import { site } from '@/content/site';
import { getFeaturedProjects } from '@/content/projects';
import { skillGroups } from '@/content/skills';
import { aboutSections } from '@/content/about';
import { current, currentUpdated } from '@/content/current';

// Static class names so Tailwind can see them. Each grid matches its column
// count to the number of items, so two sit as a balanced pair rather than
// leaving an empty third column on a wide screen.
const CURRENT_COLUMNS: Record<number, string> = {
  1: 'max-w-2xl',
  2: 'grid gap-4 sm:grid-cols-2',
  3: 'grid gap-4 sm:grid-cols-3',
};

const FEATURED_COLUMNS: Record<number, string> = {
  1: 'grid gap-5 sm:max-w-md',
  2: 'grid gap-5 sm:grid-cols-2',
  3: 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3',
};

export default function HomePage() {
  const featured = getFeaturedProjects();
  const featuredLayout =
    FEATURED_COLUMNS[Math.min(featured.length, 3)] ?? FEATURED_COLUMNS[3];
  const currentLayout =
    CURRENT_COLUMNS[Math.min(current.length, 3)] ?? CURRENT_COLUMNS[3];

  return (
    <PageShell width="wide">
      {/* Name and links. The role sits under the name in the sidebar, so it
          is not repeated here. */}
      <section className="max-w-2xl">
        <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-ink sm:text-5xl">
          {site.name}
        </h1>
        <div className="mt-5">
          <SocialLinks size="sm" />
        </div>
      </section>

      {/* Introduction. Edit the prose in src/content/about.ts. */}
      {aboutSections.map((section) => (
        <section key={section.heading} className="mt-14 max-w-2xl">
          <h2 className="mb-4 text-xl font-semibold tracking-tight text-ink">
            {section.heading}
          </h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-muted">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}

      {/* Current work, as tiles. Edit src/content/current.ts. */}
      {current.length > 0 ? (
        <section className="mt-16">
          <div className="mb-5 flex flex-wrap items-baseline gap-3">
            <h2 className="text-xl font-semibold tracking-tight text-ink">
              Current Work and Interests
            </h2>
            <span className="text-[11px] text-faint">
              Updated {currentUpdated}
            </span>
          </div>
          <div className={currentLayout}>
            {current.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-line bg-surface p-5"
              >
                <h3 className="text-[14px] font-semibold text-ink">
                  {item.label}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Selected work. */}
      <section className="mt-20">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight text-ink">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="text-[13px] font-medium text-accent transition hover:text-accent-strong"
          >
            All projects &rarr;
          </Link>
        </div>

        <div className={featuredLayout}>
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Skills. Scannable rather than prose. */}
      <section className="mt-20">
        <h2 className="mb-6 text-xl font-semibold tracking-tight text-ink">
          What I work with
        </h2>
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <dt className="mb-2.5 text-[13px] font-semibold text-ink">
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Collaboration call to action. */}
      <section className="mt-20 rounded-xl border border-line bg-surface p-7">
        <h2 className="text-xl font-semibold tracking-tight text-ink">
          Open to collaborations
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
          I am interested in work involving assistive technology, health and
          wellbeing tools, wearables and socially assistive robotics. If you
          are developing something in that space, or you need a bespoke
          assistive tool for personal use, I would like to hear about it.
        </p>
        <Link
          href={site.contactPath}
          className="mt-5 inline-block rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent-strong"
        >
          Send me a message
        </Link>
      </section>
    </PageShell>
  );
}
