import { describeTeamWork } from './describeTeamWork';
import { jobsShownBy, nobodyAssigned, type TeamWorkFilter } from '$lib/data/teamWorkFilter';
import { loadTeamWork } from '$lib/server/organisations/loadTeamWork';
import { noSuchOrganisation, reachableOrganisation } from '../organisationAccess';
import { objectSchema, readText } from '../actionTypes';
import { organisationIdField } from './organisationDetailsFields';
import { readTeamWorkFilter, teamWorkFilterFields } from './readTeamWorkFilter';
import { teamPeopleOf } from '$lib/data/teamPeople';
import { validateRecordId } from '$lib/data/isUuid';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import type { TeamWorkGroup } from '$lib/data/organisationTeamWork';

export const teamWorkActions: McpAction[] = [
	{
		name: 'read_team_work',
		area: 'organisations',
		audience: 'everyone',
		isWrite: false,
		summary:
			"the open administration, sales and marketing jobs across an organisation's active products, the development and infrastructure tasks with a question waiting on someone, and the input asked on its documents, area by area, with who owns each and whose move it is, as its Tasks page lists them",
		guidance:
			`Filter as the page does: assignedTo "me" for the caller's own jobs, "${nobodyAssigned}" for the ones nobody has taken, productId, status. ` +
			'Products on hold or closed are left out, as on the page, unless projectStanding asks for them. ' +
			'Each job is changed on its product with the task id given: add_task_assignees puts a name on it, update_task_status and the rest. ' +
			"Input asked on a document is answered on the document's page, at the address given. " +
			"The rest of the development work is on each product's board, read with read_task_queue.",
		inputSchema: objectSchema({ organisationId: organisationIdField, ...teamWorkFilterFields }, ['organisationId']),
		run: async (caller, input) => readTeamWork(caller, input)
	}
];

async function readTeamWork(caller: McpCaller, input: Record<string, unknown>): Promise<string> {
	const organisationId = readText(input, 'organisationId');
	const idRefusal = validateRecordId('organisationId', organisationId);
	if (idRefusal !== null) return idRefusal;
	const filter = readTeamWorkFilter(input, caller.accountId);
	if (typeof filter === 'string') return filter;
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return noSuchOrganisation;
	const { groups, peopleByProduct } = await loadTeamWork(caller.supabase, caller.accountId, organisation);
	const people = teamPeopleOf(peopleByProduct);
	return describeTeamWork(groupsShownBy(groups, filter), organisation.name, people);
}

function groupsShownBy(groups: TeamWorkGroup[], filter: TeamWorkFilter): TeamWorkGroup[] {
	return groups.map((group) => ({ ...group, items: jobsShownBy(group.items, filter) }));
}
