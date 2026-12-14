import type { SupabaseClient } from '@supabase/supabase-js';
import { cisPaymentOf, type CisPayment } from '$lib/data/books/cis/cisStatement';
import { isInTaxMonth, type TaxMonth } from '$lib/data/books/cis/taxMonths';
import { findExpenses, type Expense } from '$lib/server/books/expenses';
import { billOf, findBills } from '$lib/server/books/suppliers/bills';
import { amountBeforeVatOf } from './billBeforeVat';
import { findCisDeductions, type KeptCisDeduction } from './cisDeductions';

const everyCost = false;

function paymentOf(deduction: KeptCisDeduction, expense: Expense, reference: string): CisPayment {
	const { expenseId, supplierId, ...split } = deduction;
	const paidOn = expense.paidOn as string;
	const bill = { ...split, expenseId, supplierId, description: expense.description, reference, paidOn, gross: amountBeforeVatOf(expense) };
	return cisPaymentOf(bill, expense.amount);
}

/** Every payment made with CIS taken, to every subcontractor, by the day each was paid. */
export async function findCisPayments(supabase: SupabaseClient, organisationId: string): Promise<CisPayment[]> {
	const [deductions, expenses] = await Promise.all([findCisDeductions(supabase, organisationId), findExpenses(supabase, organisationId, everyCost)]);
	const paid = new Map(expenses.filter((expense) => expense.paidOn !== null).map((expense) => [expense.id, expense]));
	const taken = deductions.filter((deduction) => paid.has(deduction.expenseId));
	const bills = await findBills(supabase, organisationId, taken.map((deduction) => deduction.expenseId));
	const payments = taken.map((deduction) => paymentOf(deduction, paid.get(deduction.expenseId) as Expense, billOf(bills, deduction.expenseId).reference));
	return payments.sort((first, second) => first.paidOn.localeCompare(second.paidOn));
}

/** Every payment made with CIS taken in the tax month, to every subcontractor, by the day each was paid. */
export async function findTaxMonthPayments(supabase: SupabaseClient, organisationId: string, taxMonth: TaxMonth): Promise<CisPayment[]> {
	const payments = await findCisPayments(supabase, organisationId);
	return payments.filter((payment) => isInTaxMonth(payment.paidOn, taxMonth));
}
