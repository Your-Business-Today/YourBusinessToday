import { differenceOf, sumMoney } from '$lib/data/books/money';
import type { CisDeduction } from './cisDeduction';
import type { CisRegistration } from './cisRegistration';
import { taxMonthOf, type TaxMonth } from './taxMonths';

/** One payment to a subcontractor with CIS taken: the bill, the day it was paid, and what it split into. */
export type CisPayment = CisDeduction & {
	expenseId: string;
	supplierId: string;
	description: string;
	reference: string;
	paidOn: string;
	gross: number;
	paidNet: number;
};

/** What a tax month's payments to one subcontractor add up to. */
export type CisTotals = { gross: number; materials: number; labour: number; deduction: number; paidNet: number };

/** A subcontractor's payment and deduction statement for one tax month. */
export type CisStatement = {
	taxMonth: TaxMonth;
	contractorName: string;
	subcontractorName: string;
	registration: CisRegistration | null;
	payments: CisPayment[];
	totals: CisTotals;
};

const totalOf = (payments: CisPayment[], amountOf: (payment: CisPayment) => number) => sumMoney(payments.map(amountOf));

/** What the payments add up to: gross, materials, labour, the deduction and what was paid after it. */
export function cisTotalsOf(payments: CisPayment[]): CisTotals {
	return {
		gross: totalOf(payments, (payment) => payment.gross),
		materials: totalOf(payments, (payment) => payment.materials),
		labour: totalOf(payments, (payment) => payment.labour),
		deduction: totalOf(payments, (payment) => payment.deduction),
		paidNet: totalOf(payments, (payment) => payment.paidNet)
	};
}

/** A payment as the statement shows it, from the bill and its deduction once the bill was paid: the gross is before VAT, and what was paid is the whole bill less the deduction. */
export function cisPaymentOf(bill: Omit<CisPayment, 'paidNet'>, billAmount: number): CisPayment {
	return { ...bill, paidNet: differenceOf(billAmount, bill.deduction) };
}

/** One tax month of a subcontractor's statements: the month and what its payments add up to. */
export type CisStatementMonth = CisTotals & { taxMonth: TaxMonth; paymentCount: number };

/** The tax months a subcontractor was paid in with CIS taken, the latest first, each with its totals. */
export function cisStatementMonthsOf(payments: CisPayment[]): CisStatementMonth[] {
	const taxMonths = [...new Set(payments.map((payment) => taxMonthOf(payment.paidOn)))];
	const monthOf = (taxMonth: TaxMonth) => payments.filter((payment) => taxMonthOf(payment.paidOn) === taxMonth);
	const months = taxMonths.map((taxMonth) => ({ taxMonth, paymentCount: monthOf(taxMonth).length, ...cisTotalsOf(monthOf(taxMonth)) }));
	return months.sort((first, second) => second.taxMonth.localeCompare(first.taxMonth));
}
