# My Personal Website

Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/),
deployed as a static site on [Netlify](https://netlify.com/).

**Live:** [https://shabajahmed.com](https://shabajahmed.com)

```bash
npm run dev     # local development
npm run build   # static export to ./out
npm run lint
```

---

## Pages

```
/                    Hero, about, selected projects, what I'm working on, skills
/projects            Documented projects
/projects/<slug>     Project write-ups
/articles            Book reviews, essays and notes
/articles/<slug>     Individual articles
/experience          Roles, education, awards
/contact             Netlify-backed contact form
```

`/contact` is deliberately kept out of the main navigation — it's reached from
the homepage buttons and the footer, which keeps the nav to four tabs so they
fit in one row on a phone.

---

## Writing content

Most content is markdown. Drop a file in the right folder and the page, the
listing entry and the navigation all follow automatically.

| What | Where | How |
| --- | --- | --- |
| Article | `src/content/articles/<slug>.mdx` | Markdown + frontmatter |
| Project write-up | `src/content/projects/<slug>.mdx` | Markdown + frontmatter |
| Roles, education, awards | `src/content/experience.ts` | Edit the arrays |
| What you're working on | `src/content/current.ts` | Edit the array |
| Skills | `src/content/skills.ts` | Edit the array |
| Name, role, socials | `src/content/site.ts` | Edit the object |

### Adding an article

Create `src/content/articles/my-thoughts-on-x.mdx`:

```mdx
---
title: "What I learned from X"
date: "2026-10-04"
kind: "Book review"
summary: "One or two sentences, shown on the listing."
---

## A heading

Ordinary markdown. **Bold**, [links](https://example.com), lists, tables,
code fences and images all work.
```

`title`, `date` and `summary` are required — the build fails with a clear
message if one is missing, rather than shipping a half-empty card. `kind` is
`Essay`, `Book review` or `Note` (defaults to `Essay`). Add `draft: true` to
keep something off the listing and out of search while you work on it; it
still renders at its own URL so you can read it in place.

The **Articles tab only appears in the navigation once a non-draft article
exists**, so the site never shows an empty section.

> **Keep at least one `.mdx` file in each of `src/content/articles/` and
> `src/content/projects/`.** A static export can't build a dynamic route that
> produces no pages, so emptying either folder breaks the build. Rewrite the
> template files rather than deleting them.

### Adding a project

Create `src/content/projects/my-project.mdx`:

```mdx
---
title: "My Project"
date: "2026-04-01"
summary: "One or two sentences. What it does and who it's for."
tags: ["Embedded", "Assistive Technology"]
tech: ["ESP32", "C++", "BLE"]
image: "/projects/my-project/cover.jpg"
repo: "https://github.com/..."
status: "Completed"
featured: true
---

## The problem

...
```

The page header — title, summary, date, tags, tech and repo button — is built
from the frontmatter, so don't repeat it in the body.

Optional fields: `dateLabel` (show `"2024"` instead of a month when you only
know the year), `award`, `link`, `featured`, `draft`.

The four older write-ups are still hand-written React under
`src/app/projects/<slug>/`, with their metadata in `tsxProjects` in
`src/content/projects.ts`. They work exactly as before. Next.js matches static
route segments before dynamic ones, so the two styles coexist — new projects
should be markdown.

### Placeholders

Anything left as `TODO` in `src/content/experience.ts` or
`src/content/current.ts` is **hidden on the live site** and listed as a
reminder in the build output:

```
[content] 2 placeholder(s) in src/content/experience.ts:
  - EnseraDesign: start date
  - MEng in Mechanical Engineering: period
```

So an unfinished entry never ships as the literal word "TODO".

---

## Contact form

`/contact` uses [Netlify Forms](https://docs.netlify.com/forms/setup/). No
email address appears anywhere on the site, so there's nothing for a scraper
to harvest. The form is plain server-rendered HTML with no client JavaScript,
and includes a honeypot field that silently discards bot submissions.

**After the first deploy containing this page**, in the Netlify dashboard:

1. **Forms** — confirm `contact` is listed.
2. **Forms → Settings → Form notifications** — add an email notification.
   Without this, submissions collect in the dashboard and nothing tells you.

---

## Writing style

The site is written in **UK English** and uses **no em dashes**. Both are
easy to lose when pasting text in from elsewhere, so it is worth checking
before you commit.

Find any that creep back in:

```bash
# Em dashes and en dashes
grep -rn $'\u2014\|\u2013' src/

# Common US spellings
grep -rniE '\b(organiz|recogniz|analyz|optimiz|behavior|modeling|catalog)[a-z]*' src/ \
  --include='*.tsx' --include='*.ts' --include='*.mdx'
```

Note that CSS property names (`color`, `scroll-behavior`) and Tailwind classes
(`transition-colors`) are US-spelled by definition and must stay that way. The
second command excludes `.css` for that reason.

Where an em dash would have gone, use a comma, a colon, or a full stop and a
new sentence. For date ranges use "to" rather than a dash.

A few habits keep the content from reading as though a machine wrote it:

- Say the specific thing. "C++ firmware on STM32" beats "embedded systems work".
- Avoid the balanced aphorism ("X and Y are rarely the same thing").
- Avoid stacked tricolons and "not just X, but Y".
- Cut throat-clearing. Start with the fact.

---

## Theme

Every colour is a token defined once in `@theme` at the top of
`src/app/ui/globals.css` — `bg`, `surface`, `raised`, `line`, `ink`, `muted`,
`faint`, `accent`. Components reference them as `text-muted`, `bg-surface`,
`border-line`, so the whole palette can be retuned in one place.

All text tokens meet WCAG AA (4.5:1) against every background they're used on.
If you change them, re-check that.

The social icons are black line art on transparent backgrounds, so they're
inverted to white in CSS rather than being re-drawn. If you ever swap in
colour icons, remove the `invert` class in `src/app/ui/social-links.tsx`.
