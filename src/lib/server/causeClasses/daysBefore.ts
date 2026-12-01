const millisecondsPerDay = 86_400_000;

/** The moment, in milliseconds, the days given before now. */
export function daysBefore(now: Date, days: number): number {
	return now.getTime() - days * millisecondsPerDay;
}
