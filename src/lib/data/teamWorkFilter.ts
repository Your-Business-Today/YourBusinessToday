import { projectStandings } from './projectStanding';
import type { TeamWorkItem } from './organisationTeamWork';

/** What the assignee filter asks for to see the jobs nobody has taken. */
export const nobodyAssigned = 'nobody';

/**
 * What narrows the Tasks page's list: whose move the job is, its product, where it stands, and whether its product is active,
 * on hold or closed. Null lets every job through.
 */
export type TeamWorkFilter = { assignedTo: string | null; productId: string | null; status: string | null; standing: string | null };

export type TeamWorkFilterField = keyof TeamWorkFilter;

export const everyJob: TeamWorkFilter = { assignedTo: null, productId: null, status: null, standing: null };

/** What the Tasks page and read_team_work show until asked otherwise: the jobs on active products alone. */
export const activeJobs: TeamWorkFilter = { ...everyJob, standing: projectStandings.active };

/** The jobs the filter lets through, in the order given. */
export function jobsShownBy(items: TeamWorkItem[], filter: TeamWorkFilter): TeamWorkItem[] {
	return items.filter((item) => isShownBy(item, filter));
}

function isShownBy(item: TeamWorkItem, filter: TeamWorkFilter): boolean {
	const isWithAskedPerson = isMoveAsAsked(item, filter.assignedTo);
	const isOnAskedProduct = isAsked(item.productId, filter.productId);
	const isAtAskedStatus = isAsked(item.status, filter.status);
	const isOnProductStandingAsAsked = isAsked(item.productStanding, filter.standing);
	return isWithAskedPerson && isOnAskedProduct && isAtAskedStatus && isOnProductStandingAsAsked;
}

function isAsked(value: string | null, asked: string | null): boolean {
	return asked === null || value === asked;
}

/** A person's jobs are the ones whose next move is theirs; the nobody filter still asks for the jobs nobody has taken. */
function isMoveAsAsked(item: TeamWorkItem, assignedTo: string | null): boolean {
	const { assigneeIds, nextActionIds } = item;
	if (assignedTo === null) return true;
	if (assignedTo === nobodyAssigned) return assigneeIds.length === 0;
	return nextActionIds.includes(assignedTo);
}
