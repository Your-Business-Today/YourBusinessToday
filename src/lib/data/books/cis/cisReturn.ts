import type { CisContractor } from './cisContractor';
import type { CisRegistration } from './cisRegistration';
import { cisDueDays } from './cisReturnRules';
import { cisTotalsOf, type CisPayment, type CisTotals } from './cisStatement';
import { taxMonthDaysOf, type TaxMonth } from './taxMonths';

/** A subcontractor on the register as the return names it. */
export type CisSubcontractor = { supplierId: string; name: string; registration: CisRegistration | null };

/** One subcontractor's line on the return: who, and what it was paid in the month. */
export type CisReturnLine = CisSubcontractor & { totals: CisTotals };

/** A return once a person has marked it filed: the totals as they stood then, and who marked it when. */
export type FiledCisReturn = {
	subcontractorCount: number;
	gross: number;
	materials: number;
	deduction: number;
	markedFiledByName: string;
	markedFiledAt: string;
};

/** A tax month's CIS300: each subcontractor paid, the totals, the days it is due, and whether it is filed. */
export type CisReturn = {
	taxMonth: TaxMonth;
	contractor: CisContractor;
	lines: CisReturnLine[];
	totals: CisTotals;
	isNil: boolean;
	returnDueOn: string;
	paymentDueOn: string;
	filed: FiledCisReturn | null;
};

const twoDigits = (value: number) => String(value).padStart(2, '0');
const yearAndMonthLength = 7;

/** The days in the month after a tax month ends by which its return, and its deductions, are due. */
export function cisDueDaysOf(taxMonth: TaxMonth): { returnDueOn: string; paymentDueOn: string } {
	const { endsOn } = taxMonthDaysOf(taxMonth);
	const month = endsOn.slice(0, yearAndMonthLength);
	return { returnDueOn: `${month}-${twoDigits(cisDueDays.returnDueDay)}`, paymentDueOn: `${month}-${twoDigits(cisDueDays.electronicPaymentDueDay)}` };
}

function lineOf(subcontractor: CisSubcontractor, payments: CisPayment[]): CisReturnLine {
	const own = payments.filter((payment) => payment.supplierId === subcontractor.supplierId);
	return { ...subcontractor, totals: cisTotalsOf(own) };
}

/** What the month asks of the return: the payments made in it with CIS taken, by subcontractor, or a nil return when none was. */
export type CisReturnSources = { contractor: CisContractor; payments: CisPayment[]; subcontractors: CisSubcontractor[]; filed: FiledCisReturn | null };

/** The return for a tax month, worked from the payments made in it: one line for each subcontractor paid. */
export function cisReturnOf(taxMonth: TaxMonth, sources: CisReturnSources): CisReturn {
	const { contractor, payments, subcontractors, filed } = sources;
	const paidIds = new Set(payments.map((payment) => payment.supplierId));
	const lines = subcontractors.filter((subcontractor) => paidIds.has(subcontractor.supplierId)).map((subcontractor) => lineOf(subcontractor, payments));
	return { taxMonth, contractor, lines, totals: cisTotalsOf(payments), isNil: lines.length === 0, ...cisDueDaysOf(taxMonth), filed };
}
