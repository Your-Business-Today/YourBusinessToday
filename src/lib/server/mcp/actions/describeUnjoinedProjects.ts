import { forOrganisation } from './describeProject';
import { getUnjoinedProjects, type UnjoinedProject } from '$lib/server/projects/everyProject/getUnjoinedProjects';
import { matchesOrganisationFilter, type OrganisationFilter } from '$lib/data/organisationFilter';
import { projectStatusLabels } from '$lib/data/projectStatus';
import type { McpCaller } from '../resolveMcpCaller';

const heading = 'Projects you are not on — as an administrator you see every project, and add_me_to_project puts you on one at once:';

/** For an administrator, the lines naming every project they are not on; for anyone else, none. */
export async function unjoinedProjectLines(caller: McpCaller, filter: OrganisationFilter): Promise<string[]> {
	if (!caller.isAdmin) return [];
	const projects = await getUnjoinedProjects(caller.supabase, caller.accountId);
	const shown = projects.filter((project) => matchesOrganisationFilter(project.organisationId, filter));
	if (shown.length === 0) return [];
	return ['', heading, ...shown.map(unjoinedProjectLine)];
}

function unjoinedProjectLine(project: UnjoinedProject): string {
	const status = projectStatusLabels[project.status];
	return `${project.name} — ${status}${forOrganisation(project)}, owned by ${project.ownerName} (id: ${project.id})`;
}
