import type { SupabaseClient } from '@supabase/supabase-js';
import { parseProjectRecord, type Project } from '$lib/server/projects/projectRecord';
import type { AssignedTaskCounts } from '$lib/server/projects/getAssignedTaskCounts';
import { findInternalProjectIds } from '$lib/server/projects/findInternalProjectIds';
import { withoutProjectsHeldAsIdeas } from '$lib/server/ideas/projectsHeldAsIdeas';

/** A project as one of its members sees it: `priority` is the member's own rank for it, not the owner's. */
export type TeamProject = Project & {
	ownerName: string;
	organisationName: string;
	openTaskCount: number;
	assignedTaskCount: number;
	isInternal: boolean;
};

type TeamProjectRow = { project: Project; row: Record<string, unknown> };

/** A project moved to Ideas is left off until its idea is promoted. */
async function withoutRowsHeldAsIdeas(supabase: SupabaseClient, rows: TeamProjectRow[]): Promise<TeamProjectRow[]> {
	const shown = await withoutProjectsHeldAsIdeas(supabase, rows.map(({ project }) => project));
	return rows.filter(({ project }) => shown.includes(project));
}

/** The projects one person is on but does not own, in their own order, with who owns each and how much of it is theirs. */
export async function getTeamProjects(
	supabase: SupabaseClient,
	accountId: string,
	assignedTaskCounts: AssignedTaskCounts | Promise<AssignedTaskCounts>
): Promise<TeamProject[]> {
	const teamProjectsRead = supabase.rpc('team_projects', { member: accountId });
	const [{ data, error }, countsByProject] = await Promise.all([teamProjectsRead, assignedTaskCounts]);
	if (error) throw error;
	const everyRow: TeamProjectRow[] = data.map((row: Record<string, unknown>) => ({
		project: parseProjectRecord(row.project as Record<string, unknown>),
		row
	}));
	const rows = await withoutRowsHeldAsIdeas(supabase, everyRow);
	const internalIds = await findInternalProjectIds(supabase, rows.map(({ project }) => project));
	return rows.map(({ project, row }) => ({
		...project,
		priority: row.member_priority as number,
		ownerName: row.owner_name as string,
		organisationName: (row.organisation_name as string) ?? '',
		openTaskCount: row.open_task_count as number,
		assignedTaskCount: countsByProject.forProject(project.id),
		isInternal: internalIds.has(project.id)
	}));
}
