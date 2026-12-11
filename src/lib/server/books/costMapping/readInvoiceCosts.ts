import type { SupabaseClient } from '@supabase/supabase-js';
import { invoiceCostsOf, type InvoiceCosts } from '$lib/data/books/costMapping/invoiceCosts';
import { findExpenses } from '$lib/server/books/expenses';
import { findAllocations } from './allocationRecords';

const everyCost = false;

/** The costs mapped to the invoice, each with the share it carries, oldest first. */
export async function readInvoiceCosts(supabase: SupabaseClient, organisationId: string, invoiceId: string): Promise<InvoiceCosts> {
	const kept = await findAllocations(supabase, organisationId, { invoiceId });
	if (kept.length === 0) return invoiceCostsOf([]);
	const expenses = await findExpenses(supabase, organisationId, everyCost);
	const byId = new Map(expenses.map((expense) => [expense.id, expense]));
	const costs = kept.flatMap(({ expenseId, amount }) => {
		const expense = byId.get(expenseId);
		if (expense === undefined) return [];
		const { expenseDate, supplier, description } = expense;
		return [{ expenseId, expenseDate, supplier, description, amount }];
	});
	return invoiceCostsOf(costs.sort((first, second) => first.expenseDate.localeCompare(second.expenseDate)));
}
