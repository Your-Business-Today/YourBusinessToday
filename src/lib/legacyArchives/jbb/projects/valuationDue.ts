import { ProjectStages } from './archivedProjectWords';
import { addDays, utcDayOf } from './utcDays';
import type { ArchivedProject } from './archivedProject';

/** Where a project's next valuation stood, read against the day the export was taken. */
export const ValuationDueStandings = {
	finished: 'finished',
	notSet: 'notSet',
	onHold: 'onHold',
	overdue: 'overdue',
	dueSoon: 'dueSoon',
	inHand: 'inHand'
} as const;

export type ValuationDueStanding = (typeof ValuationDueStandings)[keyof typeof ValuationDueStandings];

const dueSoonDays = 7;

export function valuationDueStanding(project: ArchivedProject, nextDue: Date | null, asAt: string): ValuationDueStanding {
	if (project.isFinished) return ValuationDueStandings.finished;
	if (nextDue === null) return ValuationDueStandings.notSet;
	if (project.stage === ProjectStages.onHold) return ValuationDueStandings.onHold;
	const asAtDay = utcDayOf(asAt);
	if (nextDue < asAtDay) return ValuationDueStandings.overdue;
	const isWithinTheWeek = nextDue <= addDays(asAtDay, dueSoonDays);
	return isWithinTheWeek ? ValuationDueStandings.dueSoon : ValuationDueStandings.inHand;
}
