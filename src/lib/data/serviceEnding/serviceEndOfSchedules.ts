import { invoiceDateAfter } from '$lib/data/books/billingPeriods';
import type { BillingFrequency } from '$lib/data/books/billingSchedule';

/** What of a billing schedule says when the client's service ends and when its last invoice is raised. */
export type ScheduleEnding = { frequency: BillingFrequency; nextInvoiceDate: string; endsOn: string | null };

/** The day the client's service ends: the latest last date of its schedules, or null while any of them runs on with none. */
export function serviceEndOf(schedules: ScheduleEnding[]): string | null {
	const isAnyRunningOn = schedules.length === 0 || schedules.some((schedule) => schedule.endsOn === null);
	if (isAnyRunningOn) return null;
	return latestOf(schedules.map((schedule) => schedule.endsOn as string));
}

/** The date of the last invoice the schedules will raise, or the end date when none raises another. */
export function lastInvoiceDateOf(schedules: ScheduleEnding[], endsOn: string): string {
	const lastDates = schedules.map(lastInvoiceDateOfSchedule).filter((date): date is string => date !== null);
	if (lastDates.length === 0) return endsOn;
	return latestOf(lastDates);
}

function lastInvoiceDateOfSchedule(schedule: ScheduleEnding): string | null {
	if (schedule.endsOn === null) return null;
	let invoiceDate = schedule.nextInvoiceDate;
	let lastDate: string | null = null;
	while (invoiceDate <= schedule.endsOn) {
		lastDate = invoiceDate;
		invoiceDate = invoiceDateAfter(invoiceDate, schedule.frequency);
	}
	return lastDate;
}

function latestOf(isoDates: string[]): string {
	return [...isoDates].sort().at(-1) as string;
}
