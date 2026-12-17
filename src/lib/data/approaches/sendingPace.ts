import { approachesPerDay } from './approachRules';

/** The pace a person may set for the hourly sending: at least one a day, and never more than the steady daily limit. */
export const dailyPaceLimits = { fewest: 1, most: approachesPerDay } as const;

const noPaceAsked = '';

/** The name the Pipeline's form gives the pace. */
export const dailyPaceField = 'dailyPace';

/** Today's limit at the pace a person chose: the pace where it is lower, else the limit itself. */
export function limitAtPace(limit: number, dailyPace: number | null): number {
	if (dailyPace === null) return limit;
	return Math.min(limit, dailyPace);
}

/** The pace asked for, as a whole number of emails a day within its limits, or none when left empty; or why it is refused. */
export function validateDailyPace(asked: string): { dailyPace: number | null } | string {
	const trimmed = asked.trim();
	if (trimmed === noPaceAsked) return { dailyPace: null };
	const dailyPace = Number(trimmed);
	const isWithinLimits = Number.isInteger(dailyPace) && dailyPace >= dailyPaceLimits.fewest && dailyPace <= dailyPaceLimits.most;
	if (!isWithinLimits) return `The pace must be a whole number of emails a day from ${dailyPaceLimits.fewest} to ${dailyPaceLimits.most}, or left empty to send up to the day's limit. Nothing was changed.`;
	return { dailyPace };
}

/** What the pace means, for the page and the connector. */
export function describeDailyPace(dailyPace: number | null): string {
	if (dailyPace === null) return 'No pace is set: the hourly sending goes up to the day\'s limit.';
	return `The hourly sending keeps to ${dailyPace} a day, or the day's limit where that is lower.`;
}
