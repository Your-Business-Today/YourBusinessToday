import type { SupabaseClient } from '@supabase/supabase-js';
import { suppliersGroup } from '$lib/data/books/cashflow/weeks/cashflowGroups';
import { sharedCostCentreOf, type BillToWeek, type InvoiceToWeek } from '$lib/data/books/cashflow/weeks/weekEntriesOfBooks';
import { supplierNameKey } from '$lib/data/books/suppliers/supplierRegister';
import { readAgedDebts } from '$lib/server/books/agedDebts/readAgedDebts';
import { findExpenses } from '$lib/server/books/expenses';
import { invoiceLinesTable } from '$lib/server/books/invoiceRecord';
import { billOf, findBills } from '$lib/server/books/suppliers/bills';
import { findSuppliers } from '$lib/server/books/suppliers/suppliers';

const unpaidOnly = true;

type LineCentreRow = { invoice_id: string; cost_centre_id: string | null };

async function findInvoiceCostCentres(supabase: SupabaseClient, organisationId: string, invoiceIds: string[]): Promise<Map<string, string | null>> {
	if (invoiceIds.length === 0) return new Map();
	const { data, error } = await supabase.from(invoiceLinesTable).select('invoice_id, cost_centre_id').eq('organisation_id', organisationId).in('invoice_id', invoiceIds);
	if (error !== null) throw error;
	const rows = data as LineCentreRow[];
	const centresOf = (invoiceId: string) => rows.filter((row) => row.invoice_id === invoiceId).map((row) => row.cost_centre_id);
	return new Map(invoiceIds.map((invoiceId) => [invoiceId, sharedCostCentreOf(centresOf(invoiceId))]));
}

/** Every issued invoice still owed, with its customer's name and the cost centre its lines share. */
export async function findInvoicesToWeek(supabase: SupabaseClient, organisationId: string): Promise<InvoiceToWeek[]> {
	const { customers } = await readAgedDebts(supabase, organisationId);
	const owed = customers.flatMap(({ customerName, invoices }) => invoices.map((invoice) => ({ ...invoice, customerName })));
	const centres = await findInvoiceCostCentres(supabase, organisationId, owed.map((invoice) => invoice.invoiceId));
	return owed.map(({ invoiceId, printedNumber, customerName, dueDate, owed: amountOwed }) => ({
		invoiceId, printedNumber, customerName, dueDate, owed: amountOwed, costCentreId: centres.get(invoiceId) ?? null
	}));
}

/** Every unpaid bill, with the day it falls due, its supplier's group on the register and its cost centre. */
export async function findBillsToWeek(supabase: SupabaseClient, organisationId: string): Promise<BillToWeek[]> {
	const [expenses, suppliers] = await Promise.all([findExpenses(supabase, organisationId, unpaidOnly), findSuppliers(supabase, organisationId)]);
	const bills = await findBills(supabase, organisationId, expenses.map((expense) => expense.id));
	const groups = new Map(suppliers.map((supplier) => [supplierNameKey(supplier.name), supplier.group]));
	return expenses.map(({ id, supplier, description, amount, costCentreId }) => ({
		expenseId: id, supplier, description, amount, costCentreId,
		dueOn: billOf(bills, id).dueOn,
		group: groups.get(supplierNameKey(supplier)) ?? suppliersGroup
	}));
}
