/** The usual bands a debt is aged in, by days past its due day. */
export const ageBands = ['notDue', 'days1to30', 'days31to60', 'days61to90', 'over90'] as const;
export type AgeBand = (typeof ageBands)[number];

export const ageBandLabels: Record<AgeBand, string> = {
	notDue: 'Not yet due',
	days1to30: '1 to 30 days',
	days31to60: '31 to 60 days',
	days61to90: '61 to 90 days',
	over90: 'Over 90 days'
};

/** The most days late each band holds, the oldest band holding the rest. */
const bandLimits: [AgeBand, number][] = [
	['notDue', 0],
	['days1to30', 30],
	['days31to60', 60],
	['days61to90', 90]
];

const dayInMilliseconds = 86_400_000;

/** How many days past its due day an invoice is on the day given; none or fewer when it is not yet due. */
export function daysLate(dueDate: string, today: string): number {
	return Math.round((Date.parse(today) - Date.parse(dueDate)) / dayInMilliseconds);
}

/** The band an invoice falls in on the day given. */
export function ageBandOf(dueDate: string, today: string): AgeBand {
	const late = daysLate(dueDate, today);
	const band = bandLimits.find(([, most]) => late <= most);
	return band === undefined ? 'over90' : band[0];
}

/** Each band at nothing, to add to. */
export function emptyBands(): Record<AgeBand, number> {
	return { notDue: 0, days1to30: 0, days31to60: 0, days61to90: 0, over90: 0 };
}
