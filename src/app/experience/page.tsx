import type { Metadata } from 'next';
import PageShell from '../ui/page-shell';
import PageHeader from '../ui/page-header';
import Chip from '../ui/chip';
import {
  roles,
  education,
  awards,
  rolePeriod,
  educationPeriod,
} from '@/content/experience';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Career history and education: embedded software, doctoral research in human-robot interaction, startup co-founding and automotive systems architecture.',
};

/** A single entry on the vertical timeline. */
function TimelineItem({
  title,
  subtitle,
  period,
  badge,
  summary,
  highlights,
  tech,
}: {
  title: string;
  subtitle: string;
  period: string;
  badge?: string;
  summary: string;
  highlights?: string[];
  tech?: string[];
}) {
  return (
    <li className="relative pb-10 pl-8 last:pb-0">
      {/* Connector line and node. */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-full w-px bg-line"
      />
      <span
        aria-hidden="true"
        className="absolute left-[-3.5px] top-1.5 h-2 w-2 rounded-full bg-accent ring-4 ring-bg"
      />

      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
        {badge ? <Chip tone="accent">{badge}</Chip> : null}
      </div>
      <p className="mt-1 text-[13px] text-muted">
        <span className="text-accent">{subtitle}</span>
        {period ? (
          <>
            <span aria-hidden="true"> · </span>
            <span className="text-faint">{period}</span>
          </>
        ) : null}
      </p>

      <p className="mt-3 text-[14px] leading-relaxed text-muted">{summary}</p>

      {highlights && highlights.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {highlights.map((h) => (
            <li
              key={h}
              className="relative pl-4 text-[14px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.62em] before:h-1 before:w-1 before:rounded-full before:bg-faint"
            >
              {h}
            </li>
          ))}
        </ul>
      ) : null}

      {tech && tech.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
      ) : null}
    </li>
  );
}

export default function ExperiencePage() {
  return (
    <PageShell>
      <PageHeader
        title="Experience"
        lead="Automotive systems engineering, an agritech startup, doctoral robotics research and embedded product work."
      />

      <section>
        <h2 className="mb-8 text-xs font-semibold tracking-widest text-faint uppercase">
          Professional
        </h2>
        <ol>
          {roles.map((role) => (
            <TimelineItem
              key={`${role.organisation}-${role.title}`}
              title={role.title}
              subtitle={role.organisation}
              period={rolePeriod(role)}
              badge={role.end === 'Present' ? 'Current' : undefined}
              summary={role.summary}
              highlights={role.highlights}
              tech={role.tech}
            />
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="mb-8 text-xs font-semibold tracking-widest text-faint uppercase">
          Education
        </h2>
        <ol>
          {education.map((item) => (
            <TimelineItem
              key={item.qualification}
              title={item.qualification}
              subtitle={item.institution}
              period={educationPeriod(item)}
              badge={item.result}
              summary={item.summary}
              highlights={item.highlights}
            />
          ))}
        </ol>
      </section>

      {/* Competition wins and work without a full write-up. Documented
          projects live on /projects instead. */}
      <section className="mt-16">
        <h2 className="mb-8 text-xs font-semibold tracking-widest text-faint uppercase">
          Awards and recognition
        </h2>
        <ul className="space-y-5">
          {awards.map((award) => (
            <li
              key={award.title}
              className="rounded-xl border border-line bg-surface p-5"
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h3 className="text-[15px] font-semibold text-ink">
                  {award.title}
                </h3>
                <span className="text-[11px] text-faint">{award.period}</span>
              </div>
              <p className="mt-1 text-[13px] text-accent">{award.context}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                {award.description}
              </p>
              {award.link ? (
                <a
                  href={award.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-[13px] font-medium text-accent transition hover:text-accent-strong"
                >
                  View on GitHub &#8599;
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
