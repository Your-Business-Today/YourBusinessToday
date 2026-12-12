import type { SupabaseClient } from '@supabase/supabase-js';
import { payBooksRefusals as refusals } from '$lib/data/staff/payBooks/payBooksRefusals';
import { monthOfDay } from '$lib/data/books/monthKey';
import { BooksRefusal } from '$lib/server/books/booksRefusal';
import { postJournalSet } from '$lib/server/books/journalSet';
import { findLatestClose } from '$lib/server/books/booksClosing';
import { keptLeave, refusedLeave, type LeaveKeeping } from '../leave/leaveKeeping';
import { openPayRegister } from '../pay/payReach';
import type { StaffKeeper } from '../staffRegisterView';
import { findPayAccounts } from './findPayAccounts';
import { readApprovedPay } from './readApprovedPay';
import { readPayPostings } from './postedPay';
import { payJournalOf, reversalJournalOf } from './payJournals';
import { keepPayPosting } from './keepPayPosting';

async function closedRefusalOn(supabase: SupabaseClient, organisationId: string, day: string): Promise<string | null> {
	const close = await findLatestClose(supabase, organisationId);
	if (close === null) return null;
	const isClosed = monthOfDay(day) <= monthOfDay(close.closed_to_month);
	return isClosed ? refusals.closed(day) : null;
}

/** Posts a period's newest approved filing to the books, reversing what an earlier filing posted, in one step: all or nothing. */
export async function postPayJournal(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return refusedLeave(refusals.notADirector);
	const { organisationId } = keeper;
	const pays = await readApprovedPay(supabase, organisationId);
	const pay = pays.find((candidate) => candidate.payPeriodId === input.payPeriodId);
	if (pay === undefined) return refusedLeave(refusals.notApproved);
	const postings = await readPayPostings(supabase, pay.payPeriodId);
	const isPosted = postings.some((posting) => posting.versionId === pay.versionId);
	if (isPosted) return keptLeave(`Version ${pay.versionNumber} is already posted to the books.`);
	const accounts = await findPayAccounts(supabase, organisationId);
	if (accounts === null) return refusedLeave(refusals.noAccounts);
	const { payDay } = pay;
	const closedRefusal = await closedRefusalOn(supabase, organisationId, payDay);
	if (closedRefusal !== null) return refusedLeave(closedRefusal);
	const standing = postings.filter((posting) => !posting.isReversed);
	try {
		const reversals = await Promise.all(standing.map((posting) => reversalJournalOf(supabase, organisationId, pay, posting)));
		const journal = await payJournalOf(supabase, organisationId, pay, accounts);
		const move = `the staff pay journal for ${payDay} was posted`;
		await postJournalSet(supabase, organisationId, [...reversals, journal], { move, whereItStands: 'read_pay_period says what is posted' });
		await keepPayPosting(supabase, { pay, journalId: journal.id, postedBy: keeper.accountId, reversed: standing, reversals });
	} catch (refusal) {
		if (refusal instanceof BooksRefusal) return refusedLeave(refusal.message);
		throw refusal;
	}
	const reversedWords = standing.length === 0 ? '' : ' The earlier posting is reversed.';
	return keptLeave(`Version ${pay.versionNumber} is posted to the books, dated ${payDay}.${reversedWords}`);
}
