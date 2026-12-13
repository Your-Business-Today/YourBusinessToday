import { daysBetween, localDateFrom } from '$lib/data/taxCalculator/taxDates';
import type { QuarterlyUpdate } from '$lib/data/taxCalculator/taxRuleTypes';
import { rulesFor, taxYearNames } from '$lib/data/taxCalculator/taxYearRules';

export type UpdateAhead = QuarterlyUpdate & { daysAway: number };

function everyQuarterlyUpdate(): QuarterlyUpdate[] {
	return taxYearNames.flatMap((taxYear) => {
		const { quarterlyUpdates } = rulesFor(taxYear);
		return quarterlyUpdates.updates;
	});
}

export function nextQuarterlyUpdateAfter(today: Date): UpdateAhead | null {
	const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
	const ahead = everyQuarterlyUpdate().filter((update) => localDateFrom(update.dueOn) >= startOfToday);
	const [next] = ahead.sort((earlier, later) => earlier.dueOn.localeCompare(later.dueOn));
	if (next === undefined) return null;
	return { ...next, daysAway: Math.round(daysBetween(startOfToday, localDateFrom(next.dueOn))) };
}

/** The four days each year a quarterly update is due, in the order they fall from the start of the tax year. */
export function quarterlyUpdateDueDays(): string[] {
	const [latestYear] = [...taxYearNames].reverse();
	const { quarterlyUpdates } = rulesFor(latestYear);
	return quarterlyUpdates.updates.map((update) => update.dueOn);
}
