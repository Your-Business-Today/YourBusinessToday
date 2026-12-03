import type { BadgeTone } from '$lib/components/site/badgeTones';
import type { OutboxStanding } from '$lib/data/approaches/outboxStanding';

/** How each standing of a sent approach is shown on the Outbox. */
export const outboxStandingBadges: Record<OutboxStanding, { label: string; tone: BadgeTone }> = {
	sent: { label: 'Sent, no reply yet', tone: 'progress' },
	replied: { label: 'Replied, wants to hear more', tone: 'positive' },
	declined: { label: 'Replied, not interested', tone: 'neutral' },
	optedOut: { label: 'Asked us to stop', tone: 'neutral' },
	failed: { label: 'Failed to send', tone: 'negative' },
	withheld: { label: 'Withheld, firm had opted out', tone: 'warning' }
};
