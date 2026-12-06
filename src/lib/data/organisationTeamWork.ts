import { internalDepartments } from './boardSide';
import { teamWorkAreaLabels, teamWorkAreaOrder, type TeamWorkArea } from './teamWorkArea';
import type { Department } from './department';
import type { ProjectStanding } from './projectStanding';
import type { TaskStatus } from './taskStatus';

/**
 * One item on the organisation's Tasks page: a team job, a question waiting on someone on build work, or input asked on a
 * document. It says what it is, where it sits, on which product and how that product stands, who has it, whose move it is, when
 * it is due and where it opens. Input asked on a document has no status, and its owner is the person asked.
 */
export type TeamWorkItem = {
	id: string;
	title: string;
	area: TeamWorkArea;
	status: TaskStatus | null;
	dueDate: string | null;
	productId: string;
	productName: string;
	productStanding: ProjectStanding;
	assigneeIds: string[];
	nextActionIds: string[];
	href: string;
};

export type TeamWorkGroup = { area: TeamWorkArea; label: string; items: TeamWorkItem[] };

const undatedLast = '9999-12-31';

/**
 * The items an area at a time, the soonest due first. The team's own departments are always listed; the questions on build work
 * and the input asked on documents only when there is some, so the page grows a tab only for what waits on someone.
 */
export function teamWorkGroups(items: TeamWorkItem[]): TeamWorkGroup[] {
	const groups = teamWorkAreaOrder.map((area) => {
		const areaItems = items.filter((item) => item.area === area).sort(bySoonestDue);
		return { area, label: teamWorkAreaLabels[area], items: areaItems };
	});
	return groups.filter(isListed);
}

/** Every area's items as one list, the soonest due first. */
export function teamWorkAcross(groups: TeamWorkGroup[]): TeamWorkItem[] {
	return groups.flatMap(({ items }) => items).sort(bySoonestDue);
}

/** Whether the next move on an item is simply with the people who have it, so nobody else needs naming. */
export function isNextMoveWithOwners(item: TeamWorkItem): boolean {
	return item.nextActionIds.every((accountId) => item.assigneeIds.includes(accountId));
}

function isListed({ area, items }: TeamWorkGroup): boolean {
	return internalDepartments.includes(area as Department) || items.length > 0;
}

function bySoonestDue(first: TeamWorkItem, second: TeamWorkItem): number {
	return (first.dueDate ?? undatedLast).localeCompare(second.dueDate ?? undatedLast);
}
