import { daysBetween, localDateFrom } from '$lib/data/taxCalculator/taxDates';
import { deadlinesStillAhead, taxDeadlinesFor, type TaxDeadline } from '$lib/data/taxCalculator/taxDeadlines';
import { rulesFor, taxYearNames } from '$lib/data/taxCalculator/taxYearRules';

export type DeadlineAhead = TaxDeadline & { daysAway: number };

export function nextDeadlineAfter(today: Date): DeadlineAhead | null {
	const deadlines = taxYearNames.flatMap((taxYear) => taxDeadlinesFor(rulesFor(taxYear)));
	const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
	const [next] = deadlinesStillAhead(deadlines, startOfToday).sort((earlier, later) => earlier.dueOn.localeCompare(later.dueOn));
	if (next === undefined) return null;
	return { ...next, daysAway: Math.round(daysBetween(startOfToday, localDateFrom(next.dueOn))) };
}
