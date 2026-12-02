import { dayInWords } from '$lib/data/serviceEnding/dayInWords';
import type { ServiceEndDates } from '$lib/data/serviceEnding/serviceEndDates';

/** The dates a confirmation commits to, each with what it is, as the Billing tab lists them. */
export function serviceEndDateRows(dates: ServiceEndDates): { label: string; day: string }[] {
	return [
		{ label: 'Service ends', day: dayInWords(dates.endsOn) },
		{ label: 'End date recorded', day: dayInWords(dates.noticeOn) },
		{ label: 'Self-service export until', day: dayInWords(dates.exportUntil) },
		{ label: 'Final export by', day: dayInWords(dates.finalExportBy) },
		{ label: 'Deleted from the live system', day: dayInWords(dates.deletionOn) },
		{ label: 'Portal accounts close', day: dayInWords(dates.accountsCloseOn) }
	];
}
