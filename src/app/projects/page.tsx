import type { Metadata } from 'next';
import PageShell from '../ui/page-shell';
import PageHeader from '../ui/page-header';
import ProjectCard from '../ui/project-card';
import { getProjects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Documented projects in embedded systems, robotics, assistive technology and software.',
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <PageShell width="wide">
      <PageHeader
        title="Projects"
        lead="Projects I have written up in detail."
      />

      {/* Tag filtering was removed while the list is short enough to scan.
          The tags are still on each card, and ui/project-card.tsx has not
          changed, so a filter can be reintroduced when this page grows. */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {projects.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted">
          Nothing published yet.
        </p>
      ) : null}
    </PageShell>
  );
}
