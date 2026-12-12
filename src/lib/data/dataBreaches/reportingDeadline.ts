/** How many hours after a breach is found the ICO is to be told. */
export const breachReportingHours = 72;

const millisecondsInAnHour = 60 * 60 * 1000;
const minutesInAnHour = 60;
const millisecondsInAMinute = 60 * 1000;

/** The time left to tell the ICO, in whole hours and minutes, or how long past it is. */
export type TimeLeftToReport = { isOverdue: boolean; hours: number; minutes: number };

/** The moment the 72 hours from finding a breach run out. */
export function reportDueAt(foundAt: string): string {
	return new Date(new Date(foundAt).getTime() + breachReportingHours * millisecondsInAnHour).toISOString();
}

export function timeLeftToReport(foundAt: string, now: Date): TimeLeftToReport {
	const leftInMilliseconds = new Date(reportDueAt(foundAt)).getTime() - now.getTime();
	const wholeMinutes = Math.floor(Math.abs(leftInMilliseconds) / millisecondsInAMinute);
	return { isOverdue: leftInMilliseconds < 0, hours: Math.floor(wholeMinutes / minutesInAnHour), minutes: wholeMinutes % minutesInAnHour };
}

/** How many whole hours after it was found the ICO was told. */
export function hoursToTell(foundAt: string, toldAt: string): number {
	return Math.floor((new Date(toldAt).getTime() - new Date(foundAt).getTime()) / millisecondsInAnHour);
}
