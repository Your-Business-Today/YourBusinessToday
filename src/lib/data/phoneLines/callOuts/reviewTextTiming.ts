import { ukClockAt } from '$lib/data/ukClock';

const millisecondsInAnHour = 3_600_000;
const hoursAfterFinishing = 12;
const hoursReviewIsWorthAsking = 72;
const daysDetailsAreKept = 30;
const hoursInADay = 24;
const daytime = { from: '09:00', until: '19:00' } as const;

function hoursBefore(now: Date, hours: number): Date {
	return new Date(now.getTime() - hours * millisecondsInAnHour);
}

/** Whether it is a time of day a caller may be asked for a review: nobody gets the text at night. */
export function isDaytimeInTheUk(now: Date): boolean {
	const { time } = ukClockAt(now);
	return time >= daytime.from && time < daytime.until;
}

/** The call-outs a review may be asked about now: finished at least twelve hours ago and no more than three days ago. */
export function finishedInReviewWindow(now: Date): { from: Date; until: Date } {
	return { from: hoursBefore(now, hoursReviewIsWorthAsking), until: hoursBefore(now, hoursAfterFinishing) };
}

/** Call-outs taken before this keep who attended and when, but no longer the message or the caller's number. */
export function detailsKeptSince(now: Date): Date {
	return hoursBefore(now, daysDetailsAreKept * hoursInADay);
}
