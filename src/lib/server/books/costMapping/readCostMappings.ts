import type { SupabaseClient } from '@supabase/supabase-js';
import { costMappingOf, costsToMapOf, type CostAllocation, type CostMapping, type InvoiceToMap } from '$lib/data/books/costMapping/costMapping';
import { findExpense, findExpenses, type Expense } from '$lib/server/books/expenses';
import { findAllocations, type KeptAllocation } from './allocationRecords';
import { findInvoicesToMap } from './invoicesToMap';

const everyCost = false;

function allocationOf(kept: KeptAllocation, invoices: Map<string, InvoiceToMap>): CostAllocation {
	const invoice = invoices.get(kept.invoiceId);
	return { invoiceId: kept.invoiceId, printedNumber: invoice?.printedNumber ?? kept.invoiceId, customerName: invoice?.customerName ?? '', amount: kept.amount };
}

/** The cost as it is mapped, its shares named by the invoices they are kept against. */
export function mappingOfExpense(expense: Expense, kept: KeptAllocation[], invoices: Map<string, InvoiceToMap>): CostMapping {
	const { id, expenseDate, supplier, description, amount } = expense;
	const allocations = kept.filter((allocation) => allocation.expenseId === id).map((allocation) => allocationOf(allocation, invoices));
	return costMappingOf({ expenseId: id, expenseDate, supplier, description, amount }, allocations);
}

/** One cost and the invoices it is mapped to, or a refusal when the books hold no such cost; with every invoice it may be mapped to. */
export async function readCostMapping(supabase: SupabaseClient, organisationId: string, expenseId: unknown): Promise<{ mapping: CostMapping; invoices: InvoiceToMap[] }> {
	const expense = await findExpense(supabase, organisationId, expenseId);
	const [kept, invoices] = await Promise.all([findAllocations(supabase, organisationId, { expenseId: expense.id }), findInvoicesToMap(supabase, organisationId)]);
	return { mapping: mappingOfExpense(expense, kept, invoices), invoices: [...invoices.values()] };
}

/** Every cost not yet fully mapped to invoices, oldest first. */
export async function readCostsToMap(supabase: SupabaseClient, organisationId: string): Promise<CostMapping[]> {
	const [expenses, kept, invoices] = await Promise.all([
		findExpenses(supabase, organisationId, everyCost),
		findAllocations(supabase, organisationId),
		findInvoicesToMap(supabase, organisationId)
	]);
	return costsToMapOf(expenses.map((expense) => mappingOfExpense(expense, kept, invoices)));
}
