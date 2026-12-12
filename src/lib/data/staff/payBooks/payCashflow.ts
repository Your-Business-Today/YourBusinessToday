import { CashflowDirections } from '$lib/data/books/cashflow/cashflowItem';
import { isWithin, type WeekEntry, type WeeksSpan } from '$lib/data/books/cashflow/weeks/weekEntry';
import type { PayePayments } from '../../companyDeadlines/taxRegistrations';
import { hmrcDueOn, pensionDueOn } from './payDueDays';
import type { ApprovedPay } from './approvedPay';

const staffGroup = 'staff';
const payPeriodRecord = 'pay_period';

/** The three payments approved pay makes, each on the day it is paid: net pay to staff, PAYE and NI to HMRC, pension to the scheme. */
function paymentsOf(pay: ApprovedPay, payePayments: PayePayments) {
	const { payDay, amounts } = pay;
	return [
		{ day: payDay, source: 'Staff net pay', amount: amounts.netPay },
		{ day: hmrcDueOn(payDay, payePayments), source: 'Staff pay: PAYE and NI to HMRC', amount: amounts.hmrc },
		{ day: pensionDueOn(payDay), source: 'Staff pay: pension to the scheme', amount: amounts.pensionOwed }
	];
}

/** Every payment approved staff pay makes within the weeks, in the Staff group, each opening its pay period. */
export function weekEntriesOfStaffPay(pays: ApprovedPay[], payePayments: PayePayments, span: WeeksSpan): WeekEntry[] {
	return pays
		.flatMap((pay) => {
			const record = { kind: payPeriodRecord, id: pay.payPeriodId } as const;
			const counted = { direction: CashflowDirections.moneyOut, group: staffGroup, costCentreId: null, isProposed: false, record } as const;
			return paymentsOf(pay, payePayments).map((payment) => ({ ...payment, ...counted }));
		})
		.filter((entry) => entry.amount > 0)
		.filter(isWithin(span));
}
