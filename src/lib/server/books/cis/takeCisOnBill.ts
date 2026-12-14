import type { SupabaseClient } from '@supabase/supabase-js';
import { cisDeductionOf, type CisDeduction } from '$lib/data/books/cis/cisDeduction';
import { findExpense, type Expense } from '$lib/server/books/expenses';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { amountBeforeVatOf } from './billBeforeVat';
import { keepCisDeduction, type KeptCisDeduction } from './cisDeductions';
import { findSubcontractorOfBill } from './subcontractorOfBill';

/** The CIS taken on a bill, with the bill it was taken on. */
export type CisTaken = { expense: Expense; deduction: KeptCisDeduction };

/**
 * Takes CIS off an unpaid bill from a subcontractor with a CIS status: the labour the person gives is split from the
 * materials, and the deduction is worked at the rate of the status and kept with the bill until it is paid. Taken again,
 * it replaces what was kept. A bill from a supplier with no status, or one paid already, is refused.
 */
export async function takeCisOnBill(supabase: SupabaseClient, organisationId: string, fields: Record<string, unknown>): Promise<CisTaken> {
	const expense = await findExpense(supabase, organisationId, fields.expenseId);
	const { supplier, registration } = await findSubcontractorOfBill(supabase, organisationId, expense.supplier);
	const deduction = cisDeductionOf({ supplier: expense.supplier, registration, amountBeforeVat: amountBeforeVatOf(expense), paidOn: expense.paidOn }, fields.labour);
	refuseWhen(typeof deduction === 'string' ? deduction : null);
	const kept = { ...(deduction as CisDeduction), expenseId: expense.id, supplierId: supplier?.id ?? '' };
	await keepCisDeduction(supabase, organisationId, kept);
	return { expense, deduction: kept };
}
