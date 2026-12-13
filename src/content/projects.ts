// ---------------------------------------------------------------------------
// PROJECTS
//
// The Projects page lists only work that has a write-up, so every card leads
// somewhere worth reading.
//
// There are two ways to add one:
//
//   1. MARKDOWN (preferred). Drop a file in src/content/projects/<slug>.mdx
//      with frontmatter. Nothing else to edit; the page and card appear
//      automatically. See the existing files there for the shape.
//
//   2. TSX, for write-ups that need custom React. Add an entry to
//      `tsxProjects` below and create src/app/projects/<slug>/page.tsx.
//
// Awards and undocumented work live in src/content/experience.ts instead, so
// that this page stays focused on documented projects.
// ---------------------------------------------------------------------------

import { getMdxProject, getMdxProjects, type ProjectMeta } from './mdx';

export type ProjectEntry = {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD). Sorts the listing, newest first. */
  date: string;
  /** Displayed instead of the date when you only know the year. */
  dateLabel?: string;
  summary: string;
  tags: string[];
  tech: string[];
  image?: string;
  repo?: string;
  link?: string;
  award?: string;
  status?: string;
  /** Shown in "Selected work" on the homepage. Aim for three. */
  featured?: boolean;
  draft?: boolean;
};

/**
 * Write-ups that are hand-written React, at src/app/projects/<slug>/page.tsx.
 * New projects should normally be markdown instead. See the note above.
 */
const tsxProjects: ProjectEntry[] = [
  {
    slug: 'SAR-for-habit-formation',
    title: 'Socially Assistive Robot for Habit Formation',
    date: '2025-06-01',
    dateLabel: '2025',
    summary:
      'A desk robot that coaches people through building a daily exercise habit, evaluated in a long-term study against a screen-only equivalent. The core of my PhD research.',
    tags: ['Robotics', 'Research', 'Assistive Technology'],
    tech: ['Python', 'MQTT', 'Raspberry Pi', 'Microservices', 'State machines'],
    image: '/projects/SAR-for-habit-formation/SAR-for-habit-formation.jpg',
    featured: true,
    repo: 'https://github.com/shabaj-ahmed/SAR_for_habit_formation',
    status: 'Completed',
  },
  {
    slug: 'photo-album',
    title: 'Photo Album Application',
    date: '2025-05-14',
    summary:
      'A private, offline desktop app that makes thousands of unsorted photos searchable by the people, places and events in them.',
    tags: ['Software'],
    tech: ['Python', 'PyQt6', 'SQLite'],
    image: '/projects/photo-album/photo-album.jpg',
    repo: 'https://github.com/shabaj-ahmed/photo_album',
    status: 'Active',
  },
  {
    slug: 'progressable',
    title: 'Progressable, an exercise journalling app',
    date: '2023-01-24',
    summary:
      'A cross-platform app for building custom workouts and tracking reps, sets, duration and intensity, so athletes can compete against their own previous best.',
    tags: ['Mobile'],
    tech: ['Flutter', 'Dart', 'Firebase'],
    image: '/projects/progressable/logo.jpg',
    repo: 'https://github.com/shabaj-ahmed/progressable',
    status: 'Archived',
  },
  {
    slug: 'balancing-robot',
    title: 'Two-Wheel Self-Balancing Robot',
    date: '2019-08-14',
    summary:
      'A build log for an inverted-pendulum robot, covering sensor fusion on the MPU-6050, PID tuning, and the wiring and construction steps to reproduce it.',
    tags: ['Robotics', 'Embedded'],
    tech: ['Arduino', 'C++', 'MPU-6050', 'PID control'],
    image: '/projects/two_wheel_balancing_robot.jpg',
    // Not featured: GUIDE took its place on the homepage. The "Selected work"
    // grid is three columns, so keep the featured count at three.
    status: 'Completed',
  },
];

function fromMdx(meta: ProjectMeta): ProjectEntry {
  return { ...meta, tags: meta.tags ?? [], tech: meta.tech ?? [] };
}

/** Every documented, published project, markdown and TSX, newest first. */
export function getProjects(): ProjectEntry[] {
  return [...tsxProjects.filter((p) => !p.draft), ...getMdxProjects().map(fromMdx)]
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** The homepage selection. */
export function getFeaturedProjects(): ProjectEntry[] {
  return getProjects().filter((p) => p.featured);
}

/**
 * Looks up a single project, drafts included, so a draft write-up still
 * renders at its own URL while you work on it.
 */
export function getProjectEntry(slug: string): ProjectEntry | undefined {
  const tsx = tsxProjects.find((p) => p.slug === slug);
  if (tsx) return tsx;
  try {
    return fromMdx(getMdxProject(slug).meta);
  } catch {
    return undefined;
  }
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  });
}

/** Prefers an explicit label over a formatted date. */
export function displayDate(p: { date: string; dateLabel?: string }): string {
  return p.dateLabel ?? formatDate(p.date);
}
