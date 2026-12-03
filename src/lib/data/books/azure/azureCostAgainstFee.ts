import { monthsInBillingPeriod, type BillingScheduleSettings } from '../billingSchedule';
import { BillingScheduleStandings, nextScheduledInvoice, standingOfSchedule } from '../billingScheduleStanding';
import type { InvoiceLineInput } from '../invoiceLineRules';
import { fromPence, toPence } from '../money';

/** A client's Azure cost in a month beside what its running schedules charge a month, staff's eyes only. */
export type BilledAzureCost = {
	month: string | null;
	isMonthSoFar: boolean;
	cost: number;
	monthlyFee: number;
	percentOfFee: number | null;
	isHalfOrMore: boolean;
	hasCostCentre: boolean;
};

type ScheduleToCharge = BillingScheduleSettings & { lines: InvoiceLineInput[] };

/** The share of the fee the Azure licensing terms let the running cost reach before the fee is looked at again. */
export const azureShareOfFeeLimit = 0.5;

const wholePercent = 100;

/** What the running schedules charge for one month: each next invoice spread over the months it covers. */
export function monthlyFeeOf(schedules: ScheduleToCharge[]): number {
	const running = schedules.filter((schedule) => standingOfSchedule(schedule) === BillingScheduleStandings.running);
	const pence = running.map((schedule) => toPence(nextScheduledInvoice(schedule).total) / monthsInBillingPeriod[schedule.frequency]);
	return fromPence(Math.round(pence.reduce((total, part) => total + part, 0)));
}

/** The Azure cost as a whole percentage of the monthly fee, null with no fee, and whether it has reached half. */
export function azureAgainstFee(cost: number, monthlyFee: number): { percentOfFee: number | null; isHalfOrMore: boolean } {
	if (monthlyFee <= 0) return { percentOfFee: null, isHalfOrMore: cost > 0 };
	const share = cost / monthlyFee;
	return { percentOfFee: Math.round(share * wholePercent), isHalfOrMore: share >= azureShareOfFeeLimit };
}
