import type { SupabaseClient } from '@supabase/supabase-js';
import { monthOfDay, type MonthKey } from '$lib/data/books/monthKey';
import { serviceOfSupplier } from '$lib/data/books/serviceCosts/registerServices';
import type { ServiceCostEntry } from '$lib/data/books/serviceCosts/serviceCostLines';
import { findExpenses, type Expense } from '$lib/server/books/expenses';

const everyCost = false;
const readFromTheBooks = 'These books';

function entryOf(expense: Expense, organisationId: string): ServiceCostEntry | null {
	const service = serviceOfSupplier(expense.supplier);
	if (service === null) return null;
	return { service: service.key, payerOrganisationId: organisationId, billedOn: expense.expenseDate, amount: expense.amount, readFrom: readFromTheBooks, billReference: expense.description };
}

/** The month's costs in the organisation's own books from a service's supplier, read afresh rather than kept twice. */
export async function readServiceCostsFromBooks(supabase: SupabaseClient, organisationId: string, month: MonthKey): Promise<ServiceCostEntry[]> {
	const expenses = await findExpenses(supabase, organisationId, everyCost);
	const inMonth = expenses.filter((expense) => monthOfDay(expense.expenseDate) === month).reverse();
	return inMonth.map((expense) => entryOf(expense, organisationId)).filter((entry) => entry !== null);
}
