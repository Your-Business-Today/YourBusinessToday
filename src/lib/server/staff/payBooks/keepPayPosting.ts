import type { SupabaseClient } from '@supabase/supabase-js';
import type { ApprovedPay } from '$lib/data/staff/payBooks/approvedPay';
import type { StepJournal } from '$lib/server/books/journalStep';
import { payBooksTables } from './payBooksStorage';
import type { PayPosting } from './postedPay';

/** What was posted: the filing's journal, and each earlier posting with the journal that reversed it. */
export type PostingKept = { pay: ApprovedPay; journalId: string; postedBy: string; reversed: PayPosting[]; reversals: StepJournal[] };

/** Keeps the record of a posting and of every earlier posting it reversed. */
export async function keepPayPosting(supabase: SupabaseClient, kept: PostingKept): Promise<void> {
	const { pay, journalId, postedBy, reversed, reversals } = kept;
	const posting = { pay_period_id: pay.payPeriodId, version_id: pay.versionId, journal_id: journalId, posted_by: postedBy };
	const { error } = await supabase.from(payBooksTables.postings).insert(posting);
	if (error) throw error;
	if (reversed.length === 0) return;
	const rows = reversed.map((earlier, index) => ({ posting_id: earlier.id, journal_id: reversals[index].id }));
	const reversing = await supabase.from(payBooksTables.reversals).insert(rows);
	if (reversing.error) throw reversing.error;
}
