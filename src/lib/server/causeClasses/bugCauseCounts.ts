import { unclassedCauseName, type BugCauseCount } from '$lib/data/bugCausePeriod';
import type { CauseClass } from '$lib/data/causeClass';
import { daysBefore } from './daysBefore';
import type { BugCauseRow } from './bugCauseRows';

/** The bugs raised in the last days given (all of them for null), counted by class, with those not yet classed last. */
export function countBugsByCause(bugs: BugCauseRow[], classes: CauseClass[], days: number | null, now: Date): BugCauseCount[] {
	const inPeriod = bugs.filter((bug) => isRaisedWithin(bug, days, now));
	const classCounts = classes.map((causeClass) => ({
		name: causeClass.name,
		count: inPeriod.filter((bug) => bug.causeClassId === causeClass.id).length
	}));
	const knownIds = new Set(classes.map((causeClass) => causeClass.id));
	const unclassedCount = inPeriod.filter((bug) => bug.causeClassId === null || !knownIds.has(bug.causeClassId)).length;
	return [...classCounts, { name: unclassedCauseName, count: unclassedCount }];
}

function isRaisedWithin(bug: BugCauseRow, days: number | null, now: Date): boolean {
	if (days === null) return true;
	return Date.parse(bug.createdAt) >= daysBefore(now, days);
}
