import { doneTaskStatus, taskStatusOrder } from '$lib/data/taskStatus';
import { activeJobs, nobodyAssigned, type TeamWorkFilter } from '$lib/data/teamWorkFilter';
import { projectStandingOrder, projectStandings } from '$lib/data/projectStanding';
import { isUuid } from '$lib/data/isUuid';
import { readOptionalText, textField } from '../actionTypes';

const assignedToMe = 'me';
const openStatuses = taskStatusOrder.filter((status) => status !== doneTaskStatus);
const everyStanding = 'every';
const standingsAsked = [...projectStandingOrder, everyStanding];

/** The filters read_team_work takes, the same as the Tasks page's filter bar. */
export const teamWorkFilterFields = {
	assignedTo: textField(`Only the jobs whose next move is "${assignedToMe}" (yours) or a person's account id, or "${nobodyAssigned}" for the jobs nobody is assigned to`),
	productId: textField("Only the jobs on one of the organisation's products, by its project id"),
	status: textField(`Only the jobs at one status: ${openStatuses.join(', ')}`),
	projectStanding: textField(
		`Which products' jobs: ${projectStandings.active} (left out, the default), ${projectStandings.onHold}, ${projectStandings.closed}, ` +
			`or ${everyStanding} for all of them. Products on hold or closed are left out unless asked for`
	)
};

const assignedToRefusal = `assignedTo is "${assignedToMe}", "${nobodyAssigned}" or an account id, as list_project_people gives it.`;
const productIdRefusal = 'productId is a project id, as list_projects gives it.';
const statusRefusal = `status is one of ${openStatuses.join(', ')}: the list holds only open jobs.`;
const standingRefusal = `projectStanding is one of ${standingsAsked.join(', ')}, or left out for ${projectStandings.active}.`;

/** The filter the input asks for, or why it cannot be read. */
export function readTeamWorkFilter(input: Record<string, unknown>, callerId: string): TeamWorkFilter | string {
	const assignedTo = readOptionalText(input, 'assignedTo');
	const productId = readOptionalText(input, 'productId');
	const status = readOptionalText(input, 'status');
	const standing = readOptionalText(input, 'projectStanding') ?? projectStandings.active;
	if (assignedTo !== null && !isPersonAsked(assignedTo)) return assignedToRefusal;
	if (productId !== null && !isUuid(productId)) return productIdRefusal;
	if (status !== null && !openStatuses.some((openStatus) => openStatus === status)) return statusRefusal;
	if (!standingsAsked.includes(standing)) return standingRefusal;
	const person = assignedTo === assignedToMe ? callerId : assignedTo;
	const standingShown = standing === everyStanding ? null : standing;
	return { ...activeJobs, assignedTo: person, productId, status, standing: standingShown };
}

function isPersonAsked(assignedTo: string): boolean {
	return assignedTo === assignedToMe || assignedTo === nobodyAssigned || isUuid(assignedTo);
}
