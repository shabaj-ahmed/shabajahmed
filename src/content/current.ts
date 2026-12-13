// ---------------------------------------------------------------------------
// CURRENT WORK AND INTERESTS
//
// Rendered as tiles on the homepage, one per item. Tiles rather than prose
// because this section is meant to be scanned: each one is a separate thread
// of work that someone could open a conversation about.
//
// Keep it to two or three items and keep it current. A stale entry is worse
// than none, so update `currentUpdated` below whenever you edit this file.
//
// Anything left starting with "TODO" is hidden from the live site and
// reported in the build output, so an unfinished entry never ships.
// ---------------------------------------------------------------------------

/** Shown next to the heading on the homepage. */
export const currentUpdated = 'December 2026';

export type CurrentItem = {
  label: string;
  description: string;
};

const items: CurrentItem[] = [
  {
    label: 'Writing up the deaf-blind bus travel study',
    description:
      'Writing the paper on work with deaf-blind participants to develop a tool that lets them use bus transport independently.',
  },
  {
    label: 'Reading behavioural psychology',
    description:
      'Working towards a question and answer game designed to help people get to know each other more deeply.',
  },
];

/**
 * Placeholder entries never reach the live site. The build prints a reminder
 * so an unfinished section does not quietly stay empty.
 */
function isPlaceholder(item: CurrentItem): boolean {
  return (
    item.label.trim().toUpperCase().startsWith('TODO') ||
    item.description.trim().toUpperCase().startsWith('TODO')
  );
}

export const current: CurrentItem[] = items.filter((i) => !isPlaceholder(i));

if (typeof window === 'undefined') {
  const hidden = items.length - current.length;
  if (current.length === 0 && items.length > 0) {
    console.warn(
      '\n  [content] src/content/current.ts is all placeholders, so the ' +
        '"Current Work and Interests" section is hidden.\n' +
        '  Fill in at least one item to show it.\n',
    );
  } else if (hidden > 0) {
    console.warn(
      `\n  [content] ${hidden} placeholder item(s) in src/content/current.ts ` +
        'are hidden from the live site.\n',
    );
  }
}
