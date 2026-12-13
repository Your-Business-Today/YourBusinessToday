import { totalOf, type LabourDay } from './labourDays';
import { hoursToDays, isKeptTrue } from './labourFigures';

/** One line of a cut of the month's labour: what it is, the days recorded and their cost. */
export type OverviewCut = { key: string; name: string; trade: string; days: number; cost: number };

const uncoded = 'uncoded';

/** The month's labour by site, the costliest first. */
export function sitesOf(days: LabourDay[], projectNames: Map<string, string>): OverviewCut[] {
	return cutBy(days, (day) => day.projectId, (projectId) => ({ name: projectNames.get(projectId) ?? projectId, trade: '' }));
}

/** The month's labour by cost code, with each code's trade, the costliest first. */
export function costCodesOf(days: LabourDay[], trades: Map<string, string>): OverviewCut[] {
	return cutBy(days, (day) => day.costCode, (code) => ({ name: code === '' ? uncoded : code, trade: trades.get(code) ?? '' }));
}

function cutBy(days: LabourDay[], keyOf: (day: LabourDay) => string, namesOf: (key: string) => { name: string; trade: string }): OverviewCut[] {
	const cuts = [...groupedBy(days, keyOf)].map(([key, grouped]) => ({
		key,
		...namesOf(key),
		days: hoursToDays(totalOf(grouped.map((day) => day.hours))),
		cost: totalOf(grouped.map((day) => day.cost))
	}));
	return cuts.sort((first, second) => second.cost - first.cost);
}

function groupedBy(days: LabourDay[], keyOf: (day: LabourDay) => string): Map<string, LabourDay[]> {
	const groups = new Map<string, LabourDay[]>();
	for (const day of days) groups.set(keyOf(day), [...(groups.get(keyOf(day)) ?? []), day]);
	return groups;
}

/** Each cost code's trade, the active cost centre's name preferred where a code was kept twice. */
export function tradesOf(costCentreRows: Record<string, string>[]): Map<string, string> {
	const activeLast = [...costCentreRows].sort((first, second) => Number(isKeptTrue(first.IsActive)) - Number(isKeptTrue(second.IsActive)));
	return new Map(activeLast.map((fields) => [fields.Code ?? '', fields.Name ?? '']));
}
