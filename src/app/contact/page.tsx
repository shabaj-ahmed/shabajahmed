import type { Metadata } from 'next';
import PageShell from '../ui/page-shell';
import PageHeader from '../ui/page-header';
import SocialLinks from '../ui/social-links';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch about assistive technology, health and wellbeing tools, wearables or socially assistive robotics.',
};

/**
 * Netlify Forms.
 *
 * No email address appears anywhere on this site, so there is nothing for a
 * scraper to harvest. Netlify detects the form in the exported HTML at deploy
 * time from the `data-netlify` attribute, captures submissions, and forwards
 * them to you.
 *
 * Three details matter and are easy to break:
 *
 *   1. The hidden `form-name` input must be present and must match the form's
 *      `name`. Without it Netlify rejects the submission.
 *   2. `netlify-honeypot` names a field that real people never see. Bots fill
 *      it in, and Netlify silently discards anything that does.
 *   3. This is a plain server-rendered form with no client JavaScript, so it
 *      works even if JS fails to load.
 *
 * AFTER DEPLOYING, do two things in the Netlify dashboard:
 *   - Forms → check "contact" is listed (it appears after the first deploy
 *     that contains this page).
 *   - Forms → Settings → Form notifications → add an email notification, or
 *     submissions will sit in the dashboard without telling you.
 */

const fieldClass =
  'w-full rounded-lg border border-line bg-raised px-3.5 py-2.5 text-[15px] text-ink ' +
  'placeholder:text-faint transition focus:border-accent focus:outline-none';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-ink';

export default function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        title="Get in touch"
        lead="Whether it is about a role, a collaboration, or a bespoke assistive tool, send me a message and I will get back to you."
      />

      <form
        name="contact"
        method="POST"
        // No trailing slash: the static export writes thank-you.html, not
        // thank-you/index.html, so "/thank-you/" resolves to a directory that
        // has no index and 404s after a successful submission.
        action="/thank-you"
        data-netlify="true"
        netlify-honeypot="bot-field"
        className="space-y-5"
      >
        {/* Required by Netlify. Must match the form name above. */}
        <input type="hidden" name="form-name" value="contact" />

        {/* Spam trap. Hidden from people, irresistible to bots. */}
        <p className="hidden">
          <label>
            Don&apos;t fill this out if you&apos;re human:{' '}
            <input name="bot-field" />
          </label>
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="name">
              Name
            </label>
            <input
              className={fieldClass}
              type="text"
              id="name"
              name="name"
              required
              autoComplete="name"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="email">
              Email
            </label>
            <input
              className={fieldClass}
              type="email"
              id="email"
              name="email"
              required
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="subject">
            Subject
          </label>
          <input
            className={fieldClass}
            type="text"
            id="subject"
            name="subject"
            required
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="message">
            Message
          </label>
          <textarea
            className={`${fieldClass} min-h-40 resize-y`}
            id="message"
            name="message"
            rows={7}
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent-strong"
        >
          Send message
        </button>
      </form>

      <div className="mt-12 border-t border-line pt-8">
        <p className="text-[14px] text-muted">
          You can also find me here:
        </p>
        <div className="mt-3">
          <SocialLinks />
        </div>
      </div>
    </PageShell>
  );
}
