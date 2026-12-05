import type { SupabaseClient } from '@supabase/supabase-js';
import { feedDaysOf, type FeedDays } from '$lib/data/books/bankFeeds/bankFeedWindow';
import { statementLinesOf, statementsOf } from '$lib/data/books/bankFeeds/starlingFeedLines';
import type { BankLineInput } from '$lib/data/books/bankLineRules';
import type { RulesApplied } from '../applyBankRules';
import { importStatementApplyingRules } from '../bankRuleRuns';
import { readBankFeedToken, type BankFeed } from './bankFeeds';
import { readStarlingAccount, readStarlingFeed, StarlingRefusal } from './starlingApi';

/** What one night brought in: the lines added, the lines the rules matched, and the last day now in the books. */
export type FeedNight = { addedCount: number; matchedCount: number; broughtInTo: string | null };

const nothingBroughtIn: FeedNight = { addedCount: 0, matchedCount: 0, broughtInTo: null };

/** Reads the finished days Starling holds since the feed last ran and brings them in, matched by the books' rules. */
export async function bringInBankFeed(supabase: SupabaseClient, feed: BankFeed, today: string): Promise<FeedNight> {
	const days = feedDaysOf({ startsOn: feed.startsOn, broughtInTo: feed.broughtInTo, today });
	if (days === null) return { ...nothingBroughtIn, broughtInTo: feed.broughtInTo };
	const token = await readBankFeedToken(supabase, feed.organisationId);
	if (token === null) throw new StarlingRefusal('The feed was taken off while it ran.');
	const lines = await readSettledLines(token, days);
	let night: FeedNight = { ...nothingBroughtIn, broughtInTo: days.to };
	for (const statement of statementsOf(lines)) night = addUp(night, await bringInStatement(supabase, feed, statement));
	return night;
}

async function readSettledLines(token: string, days: FeedDays): Promise<BankLineInput[]> {
	const account = await readStarlingAccount(token);
	return statementLinesOf(await readStarlingFeed(token, account, days));
}

async function bringInStatement(supabase: SupabaseClient, feed: BankFeed, lines: BankLineInput[]): Promise<Omit<FeedNight, 'broughtInTo'>> {
	const { connectedBy } = feed;
	const hasSomeoneToMatchAs = connectedBy !== null;
	const matchedBy = { accountId: connectedBy ?? '' };
	const imported = await importStatementApplyingRules(supabase, feed.organisationId, matchedBy, { lines, applyRules: hasSomeoneToMatchAs });
	return { addedCount: imported.addedCount, matchedCount: countMatched(imported.applied) };
}

function countMatched(applied: RulesApplied | null): number {
	if (applied === null) return 0;
	const { matched } = applied;
	return matched.length;
}

function addUp(night: FeedNight, statement: Omit<FeedNight, 'broughtInTo'>): FeedNight {
	return { ...night, addedCount: night.addedCount + statement.addedCount, matchedCount: night.matchedCount + statement.matchedCount };
}
