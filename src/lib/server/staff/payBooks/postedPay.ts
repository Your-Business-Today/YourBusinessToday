import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { PayJournalLine } from '$lib/data/staff/payBooks/payPostingAmounts';
import { payBooksTables } from './payBooksStorage';

type Row = Record<string, unknown>;

/** A journal a filing of a period posted, and whether a correction has reversed it since. */
export type PayPosting = { id: string; versionId: string; journalId: string; postedAt: string; isReversed: boolean };

async function reversedPostingIds(supabase: SupabaseClient, postingIds: string[]): Promise<Set<string>> {
	if (postingIds.length === 0) return new Set();
	const { data, error } = await supabase.from(payBooksTables.reversals).select('posting_id').in('posting_id', postingIds);
	if (error) throw error;
	return new Set((data as Row[]).map((row) => String(row.posting_id)));
}

/** Every journal a period's filings posted, oldest first; none until migration 0365 has run. */
export async function readPayPostings(supabase: SupabaseClient, payPeriodId: string): Promise<PayPosting[]> {
	const { data, error } = await supabase
		.from(payBooksTables.postings)
		.select('id, version_id, journal_id, posted_at')
		.eq('pay_period_id', payPeriodId)
		.order('posted_at', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const rows = data as Row[];
	const reversed = await reversedPostingIds(
		supabase,
		rows.map((row) => String(row.id))
	);
	return rows.map((row) => ({
		id: String(row.id),
		versionId: String(row.version_id),
		journalId: String(row.journal_id),
		postedAt: String(row.posted_at),
		isReversed: reversed.has(String(row.id))
	}));
}

/** The lines a posted journal holds, as they were posted. */
export async function readPostedLines(supabase: SupabaseClient, journalId: string): Promise<PayJournalLine[]> {
	const { data, error } = await supabase.from('books_journal_lines').select('account_id, debit, credit').eq('journal_id', journalId);
	if (error) throw error;
	return (data as Row[]).map((row) => ({
		accountId: String(row.account_id),
		costCentreId: null,
		debit: Number(row.debit),
		credit: Number(row.credit)
	}));
}
