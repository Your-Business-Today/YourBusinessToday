import type { SupabaseClient } from '@supabase/supabase-js';
import { manualJournalKind } from '$lib/data/books/journalKinds';
import { payJournalLinesOf, reversedLinesOf } from '$lib/data/staff/payBooks/payPostingAmounts';
import { costAccountNames, type PayAccounts } from '$lib/data/staff/payBooks/payAccounts';
import { payPeriodInWords } from '$lib/components/staff/payWords';
import { prepareStepJournal, type StepJournal } from '$lib/server/books/journalStep';
import type { ApprovedPay } from '$lib/data/staff/payBooks/approvedPay';
import { readPostedLines, type PayPosting } from './postedPay';

/** The journal approved pay posts, dated its pay day. */
export async function payJournalOf(supabase: SupabaseClient, organisationId: string, pay: ApprovedPay, accounts: PayAccounts): Promise<StepJournal> {
	const { period, amounts, versionNumber } = pay;
	return prepareStepJournal(supabase, organisationId, {
		journalDate: period.payDay,
		description: `Staff pay for ${payPeriodInWords(period)}, version ${versionNumber}`,
		kind: manualJournalKind,
		lines: payJournalLinesOf(amounts, accounts, costAccountNames)
	});
}

/** The journal that undoes an earlier posting of the same period, dated the pay day of the correction. */
export async function reversalJournalOf(
	supabase: SupabaseClient,
	organisationId: string,
	pay: ApprovedPay,
	posting: PayPosting
): Promise<StepJournal> {
	const posted = await readPostedLines(supabase, posting.journalId);
	return prepareStepJournal(supabase, organisationId, {
		journalDate: pay.payDay,
		description: `Reversal of the staff pay posted for ${payPeriodInWords(pay.period)}, corrected by version ${pay.versionNumber}`,
		kind: manualJournalKind,
		reversesJournalId: posting.journalId,
		lines: reversedLinesOf(posted)
	});
}
