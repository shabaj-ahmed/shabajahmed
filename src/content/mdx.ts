// ---------------------------------------------------------------------------
// MDX CONTENT LOADING
//
// Articles live in  src/content/articles/<slug>.mdx
// Project write-ups live in  src/content/projects/<slug>.mdx
//
// Each file starts with YAML frontmatter, then MDX (markdown, plus JSX if you
// want it). Everything here runs at build time only. The site is a static
// export, so no filesystem access happens in the browser.
//
// To add an article or a project, drop a .mdx file in the relevant folder.
// Nothing else needs editing.
// ---------------------------------------------------------------------------

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_ROOT = path.join(process.cwd(), 'src', 'content');

export type ArticleMeta = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  kind?: 'Essay' | 'Book review' | 'Note';
  summary: string;
  draft?: boolean;
};

export type ProjectMeta = {
  slug: string;
  title: string;
  date: string;
  dateLabel?: string;
  summary: string;
  tags?: string[];
  tech?: string[];
  image?: string;
  repo?: string;
  link?: string;
  award?: string;
  status?: string;
  featured?: boolean;
  draft?: boolean;
};

type Loaded<T> = { meta: T; body: string };

function dirFor(kind: 'articles' | 'projects') {
  return path.join(CONTENT_ROOT, kind);
}

function slugsIn(kind: 'articles' | 'projects'): string[] {
  const dir = dirFor(kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/\.mdx$/, ''));
}

function load<T>(kind: 'articles' | 'projects', slug: string): Loaded<T> {
  const file = path.join(dirFor(kind), `${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  return { meta: { slug, ...data } as T, body: content };
}

/** Fails the build loudly rather than shipping a half-filled card. */
function requireFields(
  slug: string,
  meta: Record<string, unknown>,
  fields: string[],
) {
  const missing = fields.filter((f) => !meta[f]);
  if (missing.length > 0) {
    throw new Error(
      `Frontmatter in src/content/${slug} is missing: ${missing.join(', ')}`,
    );
  }
}

// --- Articles --------------------------------------------------------------

export function getArticle(slug: string): Loaded<ArticleMeta> {
  const loaded = load<ArticleMeta>('articles', slug);
  requireFields(`articles/${slug}.mdx`, loaded.meta as never, [
    'title',
    'date',
    'summary',
  ]);
  return {
    ...loaded,
    meta: { ...loaded.meta, kind: loaded.meta.kind ?? 'Essay' },
  };
}

/**
 * Every article slug, drafts included. Used to build the routes, so that a
 * draft can be previewed at its own URL before you publish it.
 *
 * Keep at least one .mdx file in src/content/articles/. A static export
 * cannot build a dynamic route that produces no pages.
 */
export function articleSlugs(): string[] {
  return slugsIn('articles');
}

/** Published articles, newest first. */
export function getArticles(): ArticleMeta[] {
  return slugsIn('articles')
    .map((slug) => getArticle(slug).meta)
    .filter((m) => !m.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// --- Project write-ups -----------------------------------------------------

export function getMdxProject(slug: string): Loaded<ProjectMeta> {
  const loaded = load<ProjectMeta>('projects', slug);
  requireFields(`projects/${slug}.mdx`, loaded.meta as never, [
    'title',
    'date',
    'summary',
  ]);
  return {
    ...loaded,
    meta: {
      ...loaded.meta,
      tags: loaded.meta.tags ?? [],
      tech: loaded.meta.tech ?? [],
    },
  };
}

/** Slugs that have an .mdx write-up. Used to build the dynamic routes. */
export function mdxProjectSlugs(): string[] {
  return slugsIn('projects');
}

/** Published MDX projects, newest first. */
export function getMdxProjects(): ProjectMeta[] {
  return mdxProjectSlugs()
    .map((slug) => getMdxProject(slug).meta)
    .filter((m) => !m.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}
