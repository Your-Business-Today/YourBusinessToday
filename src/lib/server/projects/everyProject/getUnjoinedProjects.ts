import { getMemberProjectIds } from '$lib/server/members/getMemberProjectIds';
import { parseProjectStatus, type ProjectStatus } from '$lib/data/projectStatus';
import { readOwnerNames } from './readOwnerNames';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A project an administrator can see but neither owns nor is on, with who owns it. */
export type UnjoinedProject = {
	id: string;
	name: string;
	status: ProjectStatus;
	ownerName: string;
	organisationId: string | null;
	organisationName: string;
};

type ProjectRow = { id: string; name: string; status: unknown; owner_id: string; organisation_id: string | null; organisations: { name: string } | null };

/**
 * Every project the administrator neither owns nor is on, by name. Read with the service client,
 * past row level security, so it is only ever called for an administrator.
 */
export async function getUnjoinedProjects(supabase: SupabaseClient, accountId: string): Promise<UnjoinedProject[]> {
	const [everyRow, memberProjectIds] = await Promise.all([readEveryProject(supabase), getMemberProjectIds(supabase, accountId)]);
	const projectsYouAreOn = new Set(memberProjectIds);
	const rows = everyRow.filter((row) => row.owner_id !== accountId && !projectsYouAreOn.has(row.id));
	const ownerNames = await readOwnerNames(supabase, rows.map((row) => row.owner_id));
	return rows.map((row) => unjoinedProjectOf(row, ownerNames));
}

function unjoinedProjectOf(row: ProjectRow, ownerNames: Map<string, string>): UnjoinedProject {
	const organisation = row.organisations;
	return {
		id: row.id,
		name: row.name,
		status: parseProjectStatus(row.status),
		ownerName: ownerNames.get(row.owner_id) ?? '',
		organisationId: row.organisation_id,
		organisationName: organisation?.name ?? ''
	};
}

async function readEveryProject(supabase: SupabaseClient): Promise<ProjectRow[]> {
	const { data, error } = await supabase.from('projects').select('id, name, status, owner_id, organisation_id, organisations(name)').order('name');
	if (error) throw error;
	return data as unknown as ProjectRow[];
}
