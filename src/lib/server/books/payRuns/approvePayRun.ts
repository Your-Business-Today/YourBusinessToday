import type { SupabaseClient } from '@supabase/supabase-js';
import { payRunApprover } from '$lib/data/books/approvers/recordApprovers';
import type { PayRun, PayRunEntry } from '$lib/data/books/payRuns/payRun';
import { approvedRun, billChangedRefusal, drawnUpRun, payRunRefusals, withdrawnRun } from '$lib/data/books/payRuns/payRunRules';
import { validateRecordId } from '$lib/data/isUuid';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { holdsApproverRole } from '$lib/server/books/approvals/holdsApproverRole';
import { BooksRefusal, refuseWhen } from '$lib/server/books/booksRefusal';
import { findExpenses, type Expense } from '$lib/server/books/expenses';
import { payExpense } from '$lib/server/books/payExpense';
import { findPayRun, payRunsTable } from './payRunRecords';

/** An approval asked for: whose books, which run, and who asks. */
export type PayRunApprovalAsked = { organisationId: string; payRunId: unknown; accountId: string };

/** What the approval paid now, and what was paid already. */
export type PayRunPaid = { run: PayRun; paidNow: number; paidBefore: number };

const isUnpaidOnly = false;

async function findRun(supabase: SupabaseClient, organisationId: string, payRunId: unknown): Promise<PayRun> {
	const runId = String(payRunId ?? '');
	refuseWhen(validateRecordId('payRunId', runId));
	const run = await findPayRun(supabase, organisationId, runId);
	if (run === null) throw new BooksRefusal(`No pay run ${runId} is in this organisation's books; list_pay_runs lists them.`);
	refuseWhen(run.status === withdrawnRun ? payRunRefusals.withdrawnRun : null);
	return run;
}

type CostsById = Map<string, Expense>;

const isUnchanged = (entry: PayRunEntry, costs: CostsById) => costs.get(entry.expenseId)?.amount === entry.amount;

const isUnpaid = (entry: PayRunEntry, costs: CostsById) => costs.get(entry.expenseId)?.paidOn === null;

function refuseChangedBills(run: PayRun, expenses: CostsById): void {
	const changed = run.bills.find((entry) => !isUnchanged(entry, expenses));
	refuseWhen(changed === undefined ? null : billChangedRefusal(changed.payee));
}

async function markApproved(supabase: SupabaseClient, run: PayRun, asked: PayRunApprovalAsked): Promise<void> {
	if (run.status === approvedRun) return;
	const approval = { status: approvedRun, approved_by: asked.accountId, approved_by_name: await getDisplayNameOf(supabase, asked.accountId), approved_at: new Date().toISOString() };
	const { error } = await supabase.from(payRunsTable).update(approval).eq('organisation_id', asked.organisationId).eq('id', run.id).eq('status', drawnUpRun);
	if (error) throw error;
}

async function payEntry(supabase: SupabaseClient, run: PayRun, entry: PayRunEntry, organisationId: string): Promise<void> {
	await payExpense(supabase, organisationId, { expenseId: entry.expenseId, paidOn: run.payOn });
}

/**
 * A director approves a run: it is kept as approved with their name and the time, then each bill in it is marked paid on
 * the run's day with its payment posted. A run approved before is finished: only the bills not yet paid are paid.
 */
export async function approvePayRun(supabase: SupabaseClient, asked: PayRunApprovalAsked): Promise<PayRunPaid> {
	const { organisationId, accountId } = asked;
	const run = await findRun(supabase, organisationId, asked.payRunId);
	const isDirector = await holdsApproverRole(supabase, { organisationId, accountId }, payRunApprover);
	refuseWhen(isDirector ? null : payRunRefusals.notADirector);
	const costs = await findExpenses(supabase, organisationId, isUnpaidOnly);
	const expenses = new Map(costs.map((expense) => [expense.id, expense]));
	refuseChangedBills(run, expenses);
	await markApproved(supabase, run, asked);
	const unpaid = run.bills.filter((entry) => isUnpaid(entry, expenses));
	for (const entry of unpaid) await payEntry(supabase, run, entry, organisationId);
	return { run, paidNow: unpaid.length, paidBefore: run.billCount - unpaid.length };
}
