import { documentInputArea, inputAskedStatusLabel } from '$lib/data/teamWorkArea';
import { formatBritishDate } from '$lib/data/britishDate';
import { taskStatusLabels } from '$lib/data/taskStatus';
import type { TeamPerson } from '$lib/data/teamPeople';
import { isNextMoveWithOwners, type TeamWorkGroup, type TeamWorkItem } from '$lib/data/organisationTeamWork';

const noDueDate = 'no due date';
const noOwner = 'no owner';

export const noTeamWork = (organisationName: string) => `The team has no open jobs across ${organisationName}'s products that match.`;

/** What is open across the team as the organisation's Tasks page shows it: a group per area, the soonest due first, each with its owners and whose move it is. */
export function describeTeamWork(groups: TeamWorkGroup[], organisationName: string, people: TeamPerson[]): string {
	const openGroups = groups.filter(hasOpenJobs);
	if (openGroups.length === 0) return noTeamWork(organisationName);
	const namesById = new Map(people.map((person) => [person.id, person.name]));
	return openGroups.map((group) => describeGroup(group, namesById)).join('\n\n');
}

function hasOpenJobs({ items }: TeamWorkGroup): boolean {
	return items.length > 0;
}

function describeGroup({ label, items }: TeamWorkGroup, namesById: Map<string, string>): string {
	return [`${label} (${items.length}):`, ...items.map((item) => describeItem(item, namesById))].join('\n');
}

function describeItem(item: TeamWorkItem, namesById: Map<string, string>): string {
	const due = item.dueDate === null ? noDueDate : `due ${formatBritishDate(item.dueDate)}`;
	const owners = ownersOf(item, namesById);
	const nextMove = nextMoveOf(item, namesById);
	return `${item.title} — ${item.productName} — ${statusOf(item)} — ${owners}${nextMove} — ${due} — ${referenceOf(item)}`;
}

function statusOf(item: TeamWorkItem): string {
	if (item.status === null) return inputAskedStatusLabel;
	return taskStatusLabels[item.status];
}

/** Whose move it is, said only when it is not simply the owners'. */
function nextMoveOf(item: TeamWorkItem, namesById: Map<string, string>): string {
	if (isNextMoveWithOwners(item)) return '';
	const names = item.nextActionIds.map((accountId) => namesById.get(accountId) ?? accountId);
	return ` — next move ${names.join(', ')}`;
}

function referenceOf(item: TeamWorkItem): string {
	if (item.area === documentInputArea) return `document ${item.href}`;
	return `task ${item.id}`;
}

function ownersOf(item: TeamWorkItem, namesById: Map<string, string>): string {
	const names = item.assigneeIds.map((assigneeId) => namesById.get(assigneeId) ?? assigneeId);
	if (names.length === 0) return noOwner;
	return `owned by ${names.join(', ')}`;
}
