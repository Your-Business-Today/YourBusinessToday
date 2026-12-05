import type { SupabaseClient } from '@supabase/supabase-js';
import { describeFeedNight, keptNoteOf } from '$lib/data/books/bankFeeds/feedNightReport';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { ukClockAt } from '$lib/data/ukClock';
import { findOrganisationsKeepingBooks } from '$lib/server/books/billingRunOrganisations';
import { messageOf } from '$lib/server/books/booksStep';
import { findEveryBankFeed, recordFeedRun, type BankFeed } from '$lib/server/books/bankFeeds/bankFeeds';
import { bringInBankFeed } from '$lib/server/books/bankFeeds/bringInBankFeed';
import { tellFeedFailure } from '$lib/server/books/bankFeeds/feedFailureEmail';
import type { WatchOutcome } from './watchRunLog';
import type { WatchSource } from './watchSource';

export const bankFeedsSourceName = 'bank_feeds';

/** Knocked by Vercel's crons before 07:00 UK time: brings each connected organisation's Starling statement into its books. */
export const bankFeedsSource: WatchSource = {
	name: bankFeedsSourceName,
	summary: "brings each organisation's Starling statement into its books every night, matched by its bank rules",
	run: runFeeds
};

type FeedOutcome = { note: string; addedCount: number };

async function runFeeds(supabase: SupabaseClient): Promise<WatchOutcome> {
	const today = ukClockAt(new Date()).date;
	const organisations = await findOrganisationsKeepingBooks(supabase);
	const names = new Map(organisations.map((organisation) => [organisation.id, organisation.name]));
	const feeds = (await findEveryBankFeed(supabase)).filter((feed) => names.has(feed.organisationId));
	const outcomes: FeedOutcome[] = [];
	for (const feed of feeds) outcomes.push(await runFeed(supabase, feed, { today, name: names.get(feed.organisationId) as string }));
	const note = outcomes.map((outcome) => outcome.note).join(' ') || 'No organisation has connected Starling.';
	const rowsWritten = outcomes.reduce((total, outcome) => total + outcome.addedCount, 0);
	return { rowsWritten, resumeMarker: new Date().toISOString(), note, isFinished: true };
}

/** One organisation's night; a failure is kept on its feed, told once to whoever connected it, and the next organisation still runs. */
async function runFeed(supabase: SupabaseClient, feed: BankFeed, place: { today: string; name: string }): Promise<FeedOutcome> {
	const { organisationId } = feed;
	try {
		const night = await bringInBankFeed(supabase, feed, place.today);
		const note = describeFeedNight(night);
		await recordFeedRun(supabase, organisationId, { broughtInTo: night.broughtInTo, isFailing: false, note, failureToldAt: null });
		return { note: `${place.name}: ${note}`, addedCount: night.addedCount };
	} catch (failure) {
		const reason = keptNoteOf(messageOf(failure));
		const failureToldAt = feed.failureToldAt ?? (await tellOnce(supabase, feed, place.name, reason));
		await recordFeedRun(supabase, organisationId, { broughtInTo: feed.broughtInTo, isFailing: true, note: reason, failureToldAt });
		return { note: `${place.name}: the statement did not come in, ${reason}`, addedCount: 0 };
	}
}

async function tellOnce(supabase: SupabaseClient, feed: BankFeed, organisationName: string, reason: string): Promise<string | null> {
	const { organisationId, connectedBy } = feed;
	const delivery = await tellFeedFailure(supabase, { organisationId, organisationName, connectedBy, reason });
	return delivery === emailDeliveries.sent ? new Date().toISOString() : null;
}
