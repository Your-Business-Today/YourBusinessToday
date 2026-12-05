import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

/** Where an organisation's Starling feed stands. The token is never part of it: it is read only by the nightly run. */
export type BankFeed = {
	organisationId: string;
	bankAccountName: string;
	connectedBy: string | null;
	startsOn: string;
	broughtInTo: string | null;
	lastRunAt: string | null;
	isFailing: boolean;
	lastRunNote: string;
	failureToldAt: string | null;
};

/** What one night's run did, kept on the feed. */
export type FeedRun = { broughtInTo: string | null; isFailing: boolean; note: string; failureToldAt: string | null };

/** What a new or renewed token is kept with. */
export type FeedConnection = { organisationId: string; token: string; accountName: string; connectedBy: string; startsOn: string };

const bankFeedsTable = 'books_bank_feeds';
const bankFeedColumns =
	'organisation_id, bank_account_name, connected_by, starts_on, brought_in_to, last_run_at, is_failing, last_run_note, failure_told_at';

type BankFeedRow = {
	organisation_id: string;
	bank_account_name: string;
	connected_by: string | null;
	starts_on: string;
	brought_in_to: string | null;
	last_run_at: string | null;
	is_failing: boolean;
	last_run_note: string;
	failure_told_at: string | null;
};

/** The organisation's feed, or null when none is connected, or the table is not there yet. */
export async function findBankFeed(supabase: SupabaseClient, organisationId: string): Promise<BankFeed | null> {
	const { data, error } = await supabase.from(bankFeedsTable).select(bankFeedColumns).eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error !== null) throw error;
	return data === null ? null : fromBankFeedRow(data as BankFeedRow);
}

/** Every connected feed, for the nightly run. */
export async function findEveryBankFeed(supabase: SupabaseClient): Promise<BankFeed[]> {
	const { data, error } = await supabase.from(bankFeedsTable).select(bankFeedColumns).order('connected_at');
	if (error !== null) throw error;
	return (data as BankFeedRow[]).map(fromBankFeedRow);
}

/** Keeps the token in Vault and the feed beside it, in one step of the database; a token kept before is replaced. */
export async function keepBankFeedToken(supabase: SupabaseClient, connection: FeedConnection): Promise<void> {
	const { error } = await supabase.rpc('keep_bank_feed_token', {
		target_organisation: connection.organisationId,
		token: connection.token,
		account_name: connection.accountName,
		connecting_account: connection.connectedBy,
		first_day: connection.startsOn
	});
	if (error !== null) throw new Error(`The token could not be kept: ${error.message}`);
}

/** The token, read from Vault for the nightly run alone, or null when the feed has gone. */
export async function readBankFeedToken(supabase: SupabaseClient, organisationId: string): Promise<string | null> {
	const { data, error } = await supabase.rpc('read_bank_feed_token', { target_organisation: organisationId });
	if (error !== null) throw new Error(`The token could not be read: ${error.message}`);
	return (data as string | null) ?? null;
}

/** Takes the feed off and deletes its token from Vault. The lines it brought in stay in the books. */
export async function forgetBankFeed(supabase: SupabaseClient, organisationId: string): Promise<void> {
	const { error } = await supabase.rpc('forget_bank_feed', { target_organisation: organisationId });
	if (error !== null) throw error;
}

/** Keeps what one night's run did on the feed. */
export async function recordFeedRun(supabase: SupabaseClient, organisationId: string, run: FeedRun): Promise<void> {
	const kept = { brought_in_to: run.broughtInTo, is_failing: run.isFailing, last_run_note: run.note, failure_told_at: run.failureToldAt };
	const { error } = await supabase.from(bankFeedsTable).update({ ...kept, last_run_at: new Date().toISOString() }).eq('organisation_id', organisationId);
	if (error !== null) throw error;
}

function fromBankFeedRow(row: BankFeedRow): BankFeed {
	return {
		organisationId: row.organisation_id,
		bankAccountName: row.bank_account_name,
		connectedBy: row.connected_by,
		startsOn: row.starts_on,
		broughtInTo: row.brought_in_to,
		lastRunAt: row.last_run_at,
		isFailing: row.is_failing,
		lastRunNote: row.last_run_note,
		failureToldAt: row.failure_told_at
	};
}
