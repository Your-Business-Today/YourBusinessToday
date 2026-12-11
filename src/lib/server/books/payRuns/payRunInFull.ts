import type { SupabaseClient } from '@supabase/supabase-js';
import type { PayRunEntry, PayRunInFull, PayRunLine } from '$lib/data/books/payRuns/payRun';
import { findExpenses, type Expense } from '$lib/server/books/expenses';
import { findPayRun } from './payRunRecords';

const isUnpaidOnly = false;

function lineOf(entry: PayRunEntry, expenses: Map<string, Expense>): PayRunLine {
	const expense = expenses.get(entry.expenseId);
	if (expense === undefined) return { ...entry, description: 'Deleted from the books', paidOn: null };
	return { ...entry, description: expense.description, paidOn: expense.paidOn };
}

/** The run with each of its bills as the books hold them now, or null when the books hold no such run. */
export async function readPayRunInFull(supabase: SupabaseClient, organisationId: string, payRunId: string): Promise<PayRunInFull | null> {
	const [run, expenses] = await Promise.all([findPayRun(supabase, organisationId, payRunId), findExpenses(supabase, organisationId, isUnpaidOnly)]);
	if (run === null) return null;
	const byId = new Map(expenses.map((expense) => [expense.id, expense]));
	return { run, lines: run.bills.map((entry) => lineOf(entry, byId)) };
}
