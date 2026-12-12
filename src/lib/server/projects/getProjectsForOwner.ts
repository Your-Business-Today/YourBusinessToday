import type { SupabaseClient } from '@supabase/supabase-js';
import { parseProjectRecord, type Project } from '$lib/server/projects/projectRecord';
import type { AssignedTaskCounts } from '$lib/server/projects/getAssignedTaskCounts';
import { getTalliesOfOwnedProjects, type ProjectTally, type TaskTally } from './ownedProjectTallies';
import { findInternalProjectIds } from './findInternalProjectIds';
import { withoutProjectsHeldAsIdeas } from '$lib/server/ideas/projectsHeldAsIdeas';

export type ProjectProgress = TaskTally & { assignedTaskCount: number; longTermGoalCount: number };

export type ProjectSummary = Project & ProjectProgress & { organisationName: string; isInternal: boolean };

const emptyTally: ProjectTally = { openTaskCount: 0, taskCount: 0, completionPercent: 0, longTermGoalCount: 0 };

/** The projects a person owns, in their own order; one moved to Ideas is left off until its idea is promoted. */
export async function getProjectsForOwner(
	supabase: SupabaseClient,
	ownerId: string,
	assignedTaskCounts: AssignedTaskCounts | Promise<AssignedTaskCounts>
): Promise<ProjectSummary[]> {
	const projectsRead = supabase
		.from('projects')
		.select('*, organisations(name)')
		.eq('owner_id', ownerId)
		.order('priority', { ascending: true });
	const [{ data, error }, tallyByProject, countsByProject] = await Promise.all([
		projectsRead,
		getTalliesOfOwnedProjects(supabase, ownerId),
		assignedTaskCounts
	]);
	if (error) throw error;
	const rows = await withoutProjectsHeldAsIdeas(supabase, data as (Record<string, unknown> & { id: string })[]);
	const projects = rows.map((row) => ({ project: parseProjectRecord(row), row }));
	const internalIds = await findInternalProjectIds(supabase, projects.map(({ project }) => project));
	return projects.map(({ project, row }) => ({
		...project,
		...(tallyByProject.get(project.id) ?? emptyTally),
		assignedTaskCount: countsByProject.forProject(project.id),
		organisationName: organisationNameOf(row),
		isInternal: internalIds.has(project.id)
	}));
}

function organisationNameOf(row: Record<string, unknown>): string {
	const organisation = row.organisations as { name: string } | null;
	return organisation?.name ?? '';
}
