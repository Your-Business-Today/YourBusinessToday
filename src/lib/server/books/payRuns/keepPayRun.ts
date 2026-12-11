import type { SupabaseClient } from '@supabase/supabase-js';
import type { PayRunEntry } from '$lib/data/books/payRuns/payRun';
import { drawnUpRun, withdrawnRun } from '$lib/data/books/payRuns/payRunRules';
import { payRunBillsTable, payRunsTable } from './payRunRecords';

/** A run to keep: whose books, the day it pays on, who drew it up and the bills it pays. */
export type PayRunToKeep = { organisationId: string; payOn: string; drawnUpBy: string; drawnUpByName: string; bills: PayRunEntry[] };

/** Keeps a run as drawn up with its bills, and answers its id; a run whose bills could not be kept is taken away again. */
export async function keepPayRun(supabase: SupabaseClient, kept: PayRunToKeep): Promise<string> {
	const run = { organisation_id: kept.organisationId, pay_on: kept.payOn, status: drawnUpRun, drawn_up_by: kept.drawnUpBy, drawn_up_by_name: kept.drawnUpByName };
	const { data, error } = await supabase.from(payRunsTable).insert(run).select('id').single();
	if (error) throw error;
	const payRunId = (data as { id: string }).id;
	const billRows = kept.bills.map((bill) => ({ pay_run_id: payRunId, expense_id: bill.expenseId, organisation_id: kept.organisationId, payee: bill.payee, amount: bill.amount }));
	const { error: billsError } = await supabase.from(payRunBillsTable).insert(billRows);
	if (billsError === null) return payRunId;
	await supabase.from(payRunsTable).update({ status: withdrawnRun, withdrawn_at: new Date().toISOString() }).eq('id', payRunId);
	throw billsError;
}

/** Withdraws a run still drawn up, so its bills may go in another; answers whether it was still drawn up. */
export async function withdrawPayRun(supabase: SupabaseClient, organisationId: string, payRunId: string): Promise<boolean> {
	const change = { status: withdrawnRun, withdrawn_at: new Date().toISOString() };
	const query = supabase.from(payRunsTable).update(change).eq('organisation_id', organisationId).eq('id', payRunId);
	const { data, error } = await query.eq('status', drawnUpRun).select('id');
	if (error) throw error;
	return (data as unknown[]).length > 0;
}
