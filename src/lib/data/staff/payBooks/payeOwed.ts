import { inPounds } from '../pay/inPounds';
import type { CompanyDeadline } from '../../companyDeadlines/companyDeadline';
import type { PayePayments } from '../../companyDeadlines/taxRegistrations';
import { payLimits } from '../pay/payRules';
import { hmrcDueOn } from './payDueDays';
import type { ApprovedPay } from './approvedPay';

const payeDeadlineKey = 'paye_payment_';

/** What approved staff pay owes HMRC, by the day it is due. */
export function payeOwedByDueDay(pays: ApprovedPay[], payePayments: PayePayments): Map<string, number> {
	const owed = new Map<string, number>();
	for (const pay of pays) {
		const { payDay, amounts } = pay;
		const dueOn = hmrcDueOn(payDay, payePayments);
		const owedBefore = owed.get(dueOn) ?? 0;
		const pence = Math.round((owedBefore + amounts.hmrc) * payLimits.penceInAPound);
		owed.set(dueOn, pence / payLimits.penceInAPound);
	}
	return owed;
}

/** The PAYE deadlines the calendar already works out, each saying what approved staff pay owes on it; no deadline is added. */
export function withPayeOwed(deadlines: CompanyDeadline[], owed: Map<string, number>): CompanyDeadline[] {
	return deadlines.map((deadline) => {
		const isPaye = deadline.key.startsWith(payeDeadlineKey);
		const amount = owed.get(deadline.dueOn);
		if (!isPaye || amount === undefined) return deadline;
		return { ...deadline, detail: `${deadline.detail} ${inPounds(amount)} is owed from approved staff pay.` };
	});
}
