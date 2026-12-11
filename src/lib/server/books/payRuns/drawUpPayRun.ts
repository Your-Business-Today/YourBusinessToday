import type { SupabaseClient } from '@supabase/supabase-js';
import { validateIsoDate } from '$lib/data/books/isoDate';
import { isTicked, payRunDraftOf, runningTotalsOf, type PayRunDraft, type RunningTotals } from '$lib/data/books/payRuns/payRunDraft';
import { longestPayee, payeeNotDueRefusal, payRunRefusals } from '$lib/data/books/payRuns/payRunRules';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { readPayables } from '$lib/server/books/payables/payables';
import { billsInLiveRuns, findPayRuns } from './payRunRecords';
import { keepPayRun } from './keepPayRun';

/** A run asked for: whose books, the day it pays on, the payees ticked, and who asked. */
export type PayRunAsked = { organisationId: string; payOn: string; payees: string[] | null; accountId: string };

/** Everything a run on the day could pay: the approved bills due by then that are not already in a run, by payee. */
export async function readPayRunDraft(supabase: SupabaseClient, organisationId: string, payOn: string): Promise<PayRunDraft> {
	refuseWhen(validateIsoDate('payOn', payOn));
	const [payables, runs] = await Promise.all([readPayables(supabase, organisationId), findPayRuns(supabase, organisationId)]);
	return payRunDraftOf(payables, payOn, billsInLiveRuns(runs));
}

function refuseUntickable(draft: PayRunDraft, payees: string[] | null): string[] {
	refuseWhen(payees === null ? payRunRefusals.payeesNotAList : null);
	const ticked = (payees as string[]).filter((payee) => payee !== '');
	refuseWhen(ticked.length === 0 ? payRunRefusals.noPayees : null);
	const dueNames = draft.payees.map((due) => due.payee);
	const unknown = ticked.find((payee) => payee.length > longestPayee || !isTicked(payee, dueNames));
	refuseWhen(unknown === undefined ? null : payeeNotDueRefusal(unknown, draft.payOn));
	return ticked;
}

/** Draws up a run of the ticked payees' approved bills due by the day; a held or unapproved bill never enters one. */
export async function drawUpPayRun(supabase: SupabaseClient, asked: PayRunAsked): Promise<RunningTotals> {
	const { organisationId, payOn, accountId } = asked;
	const draft = await readPayRunDraft(supabase, organisationId, payOn);
	const ticked = refuseUntickable(draft, asked.payees);
	const bills = draft.payees.filter((due) => isTicked(due.payee, ticked)).flatMap((due) => due.bills);
	const drawnUpByName = await getDisplayNameOf(supabase, accountId);
	await keepPayRun(supabase, { organisationId, payOn, drawnUpBy: accountId, drawnUpByName, bills });
	return runningTotalsOf(draft, ticked);
}
