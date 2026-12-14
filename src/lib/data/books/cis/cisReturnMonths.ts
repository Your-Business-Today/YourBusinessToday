import type { FiledCisReturn } from './cisReturn';
import { cisTotalsOf, type CisPayment, type CisTotals } from './cisStatement';
import { taxMonthOf, type TaxMonth } from './taxMonths';

/** One tax month in the list of returns: what its payments add up to, how many subcontractors were paid, and whether it is filed. */
export type CisReturnMonth = { taxMonth: TaxMonth; subcontractorCount: number; totals: CisTotals; filed: FiledCisReturn | null };

const monthsShown = 12;
const monthsInYear = 12;

function taxMonthsBefore(taxMonth: TaxMonth, count: number): TaxMonth[] {
	const [year, month] = taxMonth.split('-').map(Number);
	const monthNumber = year * monthsInYear + (month - 1);
	return Array.from({ length: count }, (_, back) => {
		const shown = monthNumber - back;
		return `${Math.floor(shown / monthsInYear)}-${String((shown % monthsInYear) + 1).padStart(2, '0')}`;
	});
}

function monthOf(taxMonth: TaxMonth, payments: CisPayment[], filed: Map<TaxMonth, FiledCisReturn>): CisReturnMonth {
	const own = payments.filter((payment) => taxMonthOf(payment.paidOn) === taxMonth);
	const subcontractorCount = new Set(own.map((payment) => payment.supplierId)).size;
	return { taxMonth, subcontractorCount, totals: cisTotalsOf(own), filed: filed.get(taxMonth) ?? null };
}

/** The last twelve tax months to today's, the latest first, each with its return's totals and whether it is filed. */
export function cisReturnMonthsOf(today: string, payments: CisPayment[], filed: Map<TaxMonth, FiledCisReturn>): CisReturnMonth[] {
	return taxMonthsBefore(taxMonthOf(today), monthsShown).map((taxMonth) => monthOf(taxMonth, payments, filed));
}
