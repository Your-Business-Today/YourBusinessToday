import type { BadgeTone } from '../site/badgeTones';
import { quoteStandings, type QuoteStanding } from '$lib/data/quotes/quoteStanding';

/** How each standing is coloured where it is shown as a badge. */
export const quoteStandingTones: Record<QuoteStanding, BadgeTone> = {
	[quoteStandings.draft]: 'notStarted',
	[quoteStandings.sent]: 'progress',
	[quoteStandings.accepted]: 'positive',
	[quoteStandings.declined]: 'negative',
	[quoteStandings.expired]: 'warning',
	[quoteStandings.withdrawn]: 'neutral'
};
