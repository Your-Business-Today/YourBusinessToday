/** How far back the Bugs tab counts bugs by cause: the bugs raised in the period chosen. */
export type BugCausePeriod = 'month' | 'quarter' | 'year' | 'all';

export const bugCausePeriods = { month: 'month', quarter: 'quarter', year: 'year', all: 'all' } as const;

export const bugCausePeriodOrder: BugCausePeriod[] = ['month', 'quarter', 'year', 'all'];

export const bugCausePeriodLabels: Record<BugCausePeriod, string> = {
	month: 'Last 30 days',
	quarter: 'Last 90 days',
	year: 'Last year',
	all: 'All time'
};

/** The days each period reaches back, or null for all time. */
export const bugCausePeriodDays: Record<BugCausePeriod, number | null> = {
	month: 30,
	quarter: 90,
	year: 365,
	all: null
};

export const bugCausePeriodQueryKey = 'causePeriod';

export const defaultBugCausePeriod: BugCausePeriod = bugCausePeriods.quarter;

export function parseBugCausePeriod(value: unknown): BugCausePeriod {
	const named = String(value ?? '');
	const period = bugCausePeriodOrder.find((candidate) => candidate === named);
	return period ?? defaultBugCausePeriod;
}

/** One class's count on the Bugs tab: its name, and the bugs raised in the period that carry it. */
export type BugCauseCount = { name: string; count: number };

export const unclassedCauseName = 'No class yet';
