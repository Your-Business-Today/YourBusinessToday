import { formatBritishDate } from '$lib/data/britishDate';

/** How the feed's badge looks: not started, working, or failing. */
export type FeedTone = 'notStarted' | 'positive' | 'negative';

/** What the Bank page shows of the Starling feed: never the token, only where the feed stands. */
export type BankFeedStanding = { isConnected: boolean; isFailing: boolean; badgeLabel: string; badgeTone: FeedTone; sentence: string };

/** The feed as the page reads it, or null when none is connected. */
export type FeedReading = { bankAccountName: string; broughtInTo: string | null; isFailing: boolean; lastRunNote: string };

const notConnected: BankFeedStanding = {
	isConnected: false,
	isFailing: false,
	badgeLabel: 'Starling not connected',
	badgeTone: 'notStarted',
	sentence: 'Paste a read-only Starling token below and the statement comes in by itself every night.'
};

/** Where the feed stands: waiting for its first night, brought in to a day, or failing and why. */
export function bankFeedStandingOf(feed: FeedReading | null): BankFeedStanding {
	if (feed === null) return notConnected;
	if (feed.isFailing) return failingStanding(feed);
	const connected = { isConnected: true, isFailing: false, badgeLabel: `Starling: ${feed.bankAccountName}`, badgeTone: 'positive' as const };
	if (feed.broughtInTo === null) return { ...connected, sentence: 'Connected. The statement first comes in tonight, before 07:00.' };
	return { ...connected, sentence: `Brought in to ${formatBritishDate(feed.broughtInTo)}. ${feed.lastRunNote}` };
}

function failingStanding(feed: FeedReading): BankFeedStanding {
	const sentence = `Last night's statement did not come in. ${feed.lastRunNote}`;
	return { isConnected: true, isFailing: true, badgeLabel: 'Starling failing', badgeTone: 'negative', sentence };
}
