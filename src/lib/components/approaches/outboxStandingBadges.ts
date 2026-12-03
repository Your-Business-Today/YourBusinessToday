import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { OutboxStanding } from '$lib/data/approaches/outboxStanding';

/** How each standing of a sent approach is shown: a word on the list, a sentence in the reading pane. */
export const outboxStandingBadges: Record<OutboxStanding, { label: string; sentence: string; tone: BadgeTone }> = {
	sent: { label: 'Sent', sentence: 'Sent, no reply yet', tone: 'progress' },
	replied: { label: 'Replied', sentence: 'Replied, wants to hear more', tone: 'positive' },
	declined: { label: 'Not interested', sentence: 'Replied, not interested', tone: 'neutral' },
	optedOut: { label: 'Stopped', sentence: 'Asked us to stop writing', tone: 'neutral' },
	failed: { label: 'Failed', sentence: 'Failed to send', tone: 'negative' },
	withheld: { label: 'Withheld', sentence: 'Withheld, the firm had opted out', tone: 'warning' }
};
