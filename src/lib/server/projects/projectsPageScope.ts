import { companyScopeAmong, everyCompanyAmong } from '$lib/server/owed/companyProjects';
import { getReachableProjectIds } from './getReachableProjectIds';
import { isProjectWithinScope, type CompanyScope, type NamedCompany } from '$lib/server/owed/companyScope';
import { readCompanyInAddress } from '$lib/server/owed/companyInAddress';
import type { FramePicks } from '$lib/components/frame/framePicks';
import type { ListedProject } from './getProjectsForUser';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { WaitingTask } from '$lib/server/conversations/getTasksWaitingOnYou';

/** What the projects page lists: the person's projects and the asks waiting on them. */
export type ProjectsPageWork = { projects: ListedProject[]; waitingTasks: WaitingTask[] };

/**
 * The company the projects page reads: the one its address names, else the one picked in the side bar,
 * else every company; narrowed by the same rule the connector narrows a company's lists by.
 */
export async function readProjectsPageScope(
	supabase: SupabaseClient,
	accountId: string,
	address: URL,
	framePicks: FramePicks | null
): Promise<CompanyScope> {
	const [addressedCompany, reachableProjectIds] = await Promise.all([
		readCompanyInAddress(supabase, address),
		getReachableProjectIds(supabase, accountId)
	]);
	const company = addressedCompany ?? pickedCompanyOf(framePicks);
	if (company === null) return everyCompanyAmong(reachableProjectIds);
	return companyScopeAmong(supabase, reachableProjectIds, company);
}

/** The projects and the asks that belong to the scope's company, every one of them when it names none. */
export function projectsPageWithin(
	everyProject: ListedProject[],
	everyWaitingTask: WaitingTask[],
	scope: CompanyScope
): ProjectsPageWork {
	const projects = everyProject.filter((project) => isProjectWithinScope(project.id, scope));
	const waitingTasks = everyWaitingTask.filter((task) => isProjectWithinScope(task.projectId, scope));
	return { projects, waitingTasks };
}

function pickedCompanyOf(framePicks: FramePicks | null): NamedCompany | null {
	if (framePicks === null) return null;
	const { organisations, pickedOrganisationId } = framePicks;
	return organisations.find((organisation) => organisation.id === pickedOrganisationId) ?? null;
}
