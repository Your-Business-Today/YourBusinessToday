import type { SupabaseClient } from '@supabase/supabase-js';
import { validateStarlingToken } from '$lib/data/books/bankFeeds/bankFeedRules';
import { firstFeedDayOf } from '$lib/data/books/bankFeeds/bankFeedWindow';
import { addDays } from '$lib/data/calendarDays';
import { ukClockAt } from '$lib/data/ukClock';
import { bankLinesTable } from '../bankLines';
import { findStatementAccountIfHeld } from '../bankStatementAccount';
import { keepBankFeedToken } from './bankFeeds';
import { readStarlingAccount, readStarlingFeed, StarlingRefusal } from './starlingApi';

/** Who is connecting which organisation's books, and the token as they pasted it. */
export type StarlingConnecting = { organisationId: string; connectedBy: string; token: unknown };

const theBooksBankAccount = undefined;
const yesterday = -1;

/**
 * Checks the token with Starling before keeping it, so a mistyped one, or one without the read permissions, is refused
 * on the page rather than failing at night. Answers the account's name, or why it was refused.
 */
export async function connectStarling(supabase: SupabaseClient, connecting: StarlingConnecting): Promise<{ accountName: string } | string> {
	const checked = validateStarlingToken(connecting.token);
	if (typeof checked === 'string') return checked;
	const { token } = checked;
	const today = ukClockAt(new Date()).date;
	try {
		const account = await readStarlingAccount(token);
		const day = addDays(today, yesterday);
		await readStarlingFeed(token, account, { from: day, to: day });
		const startsOn = firstFeedDayOf(await lastLineDateOf(supabase, connecting.organisationId), today);
		const { organisationId, connectedBy } = connecting;
		await keepBankFeedToken(supabase, { organisationId, token, accountName: account.name, connectedBy, startsOn });
		return { accountName: account.name };
	} catch (failure) {
		if (failure instanceof StarlingRefusal) return failure.message;
		throw failure;
	}
}

async function lastLineDateOf(supabase: SupabaseClient, organisationId: string): Promise<string | null> {
	const account = await findStatementAccountIfHeld(supabase, organisationId, theBooksBankAccount);
	if (account === null) return null;
	const latest = supabase.from(bankLinesTable).select('line_date').eq('organisation_id', organisationId).eq('bank_account_id', account.id);
	const { data, error } = await latest.order('line_date', { ascending: false }).limit(1).maybeSingle();
	if (error !== null) throw error;
	return (data as { line_date: string } | null)?.line_date ?? null;
}
