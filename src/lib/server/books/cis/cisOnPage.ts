import type { SupabaseClient } from '@supabase/supabase-js';
import type { BillCis } from '$lib/data/books/cis/billCis';
import { cisStatementMonthsOf, type CisStatementMonth } from '$lib/data/books/cis/cisStatement';
import { findExpense } from '$lib/server/books/expenses';
import { subcontractorsGroup } from '$lib/data/books/suppliers/supplierRules';
import { amountBeforeVatOf } from './billBeforeVat';
import { findCisDeduction } from './cisDeductions';
import { findCisPayments } from './cisPayments';
import { findSubcontractorOfBill } from './subcontractorOfBill';

/** The CIS on a bill, for the cost's page. */
export async function readBillCisOnPage(supabase: SupabaseClient, organisationId: string, expenseId: string): Promise<BillCis> {
	const expense = await findExpense(supabase, organisationId, expenseId);
	const [{ supplier, registration }, deduction] = await Promise.all([
		findSubcontractorOfBill(supabase, organisationId, expense.supplier),
		findCisDeduction(supabase, organisationId, expense.id)
	]);
	const isSubcontractor = registration !== null || supplier?.group === subcontractorsGroup || deduction !== null;
	return { supplierId: supplier?.id ?? null, supplierName: expense.supplier, isSubcontractor, registration, deduction, isPaid: expense.paidOn !== null, amountBeforeVat: amountBeforeVatOf(expense) };
}

/** The tax months a subcontractor was paid in with CIS taken, the latest first, for its page. */
export async function readMonthsPaidTo(supabase: SupabaseClient, organisationId: string, supplierId: string): Promise<CisStatementMonth[]> {
	const payments = await findCisPayments(supabase, organisationId);
	return cisStatementMonthsOf(payments.filter((payment) => payment.supplierId === supplierId));
}
