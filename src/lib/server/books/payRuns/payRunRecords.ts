import type { SupabaseClient } from '@supabase/supabase-js';
import { sumMoney } from '$lib/data/books/money';
import type { PayRun, PayRunEntry } from '$lib/data/books/payRuns/payRun';
import { drawnUpRun, liveRunStatuses, type PayRunStatus } from '$lib/data/books/payRuns/payRunRules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const payRunsTable = 'books_pay_runs';
export const payRunBillsTable = 'books_pay_run_bills';

type PayRunRow = {
	id: string;
	pay_on: string;
	status: PayRunStatus;
	drawn_up_by_name: string;
	drawn_up_at: string;
	approved_by_name: string;
	approved_at: string | null;
};
type PayRunBillRow = { pay_run_id: string; expense_id: string; payee: string; amount: number | string };

const runColumns = 'id, pay_on, status, drawn_up_by_name, drawn_up_at, approved_by_name, approved_at';

const entryOf = (row: PayRunBillRow): PayRunEntry => ({ expenseId: row.expense_id, payee: row.payee, amount: Number(row.amount) });

function runOf(row: PayRunRow, billRows: PayRunBillRow[]): PayRun {
	const bills = billRows.filter((bill) => bill.pay_run_id === row.id).map(entryOf);
	const total = sumMoney(bills.map((bill) => bill.amount));
	const kept = { id: row.id, payOn: row.pay_on, status: row.status, drawnUpByName: row.drawn_up_by_name, drawnUpAt: row.drawn_up_at };
	return { ...kept, approvedByName: row.approved_by_name, approvedAt: row.approved_at, bills, billCount: bills.length, total };
}

async function readRunBills(supabase: SupabaseClient, runIds: string[]): Promise<PayRunBillRow[]> {
	if (runIds.length === 0) return [];
	const { data, error } = await supabase.from(payRunBillsTable).select('pay_run_id, expense_id, payee, amount').in('pay_run_id', runIds);
	if (error) throw error;
	return data as PayRunBillRow[];
}

/** The organisation's pay runs, the latest day first, each with its bills; none before 0343 has run. */
export async function findPayRuns(supabase: SupabaseClient, organisationId: string): Promise<PayRun[]> {
	const query = supabase.from(payRunsTable).select(runColumns).eq('organisation_id', organisationId);
	const { data, error } = await query.order('pay_on', { ascending: false }).order('drawn_up_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const rows = data as PayRunRow[];
	const billRows = await readRunBills(supabase, rows.map((row) => row.id));
	return rows.map((row) => runOf(row, billRows));
}

/** The bills already in a run that is drawn up or approved, so none is put in two. */
export function billsInLiveRuns(runs: PayRun[]): Set<string> {
	const live = runs.filter((run) => liveRunStatuses.includes(run.status));
	return new Set(live.flatMap((run) => run.bills.map((bill) => bill.expenseId)));
}

/** The organisation's pay run with that id, or null when its books hold none. */
export async function findPayRun(supabase: SupabaseClient, organisationId: string, payRunId: string): Promise<PayRun | null> {
	const runs = await findPayRuns(supabase, organisationId);
	return runs.find((run) => run.id === payRunId) ?? null;
}

/** Whether the cost is in a run still waiting for a director, so it is paid only by that run's approval. */
export async function isInRunAwaitingApproval(supabase: SupabaseClient, organisationId: string, expenseId: string): Promise<boolean> {
	const runs = await findPayRuns(supabase, organisationId);
	const waiting = runs.filter((run) => run.status === drawnUpRun);
	return waiting.some((run) => run.bills.some((bill) => bill.expenseId === expenseId));
}
