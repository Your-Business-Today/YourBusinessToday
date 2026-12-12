import { BillingCovers, billingScheduleLimits, type BillingFrequency } from '$lib/data/books/billingSchedule';

const isoMonthEnd = 7;
const dayStart = 8;
const firstOfTheMonth = '01';

/** The day a schedule's first invoice is raised: today, or the first of next month once today is past the latest day a schedule bills on. */
export function firstScheduleDate(ukToday: string): string {
	const day = Number(ukToday.slice(dayStart));
	if (day <= billingScheduleLimits.latestDayOfMonth) return ukToday;
	const nextMonth = new Date(`${ukToday.slice(0, isoMonthEnd)}-${firstOfTheMonth}T00:00:00Z`);
	nextMonth.setUTCMonth(nextMonth.getUTCMonth() + 1);
	return nextMonth.toISOString().slice(0, ukToday.length);
}

/** What a schedule set up from a quote is called: the quote's title with its version and period, or the version alone when that is too long. */
export function quoteScheduleTitle(quoteTitle: string, version: number, frequency: BillingFrequency): string {
	const titled = `${quoteTitle} (v${version}, ${frequency})`;
	if (titled.length <= billingScheduleLimits.longestTitle) return titled;
	return `Quote v${version} (${frequency})`;
}

/**
 * The settings of a schedule a quote sets up: billed in advance from its first day, and each invoice left as a draft to
 * issue by hand, since nothing a quote says chooses to send invoices by themselves.
 */
export function quoteScheduleSettings(quoteTitle: string, version: number, frequency: BillingFrequency, ukToday: string) {
	const title = quoteScheduleTitle(quoteTitle, version, frequency);
	return { title, frequency, nextInvoiceDate: firstScheduleDate(ukToday), covers: BillingCovers.inAdvance, sendsByItself: false };
}
