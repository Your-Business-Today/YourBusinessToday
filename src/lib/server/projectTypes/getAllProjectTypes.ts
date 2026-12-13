import type { SupabaseClient } from '@supabase/supabase-js';
import type { ProjectType } from '$lib/data/projectTypes/projectType';

type ProjectTypeRow = { key: string; name: string; reference_project_id: string | null };

export const projectTypesTable = 'project_types';

/** Every project type, by name, each with its reference project's name. */
export async function getAllProjectTypes(supabase: SupabaseClient): Promise<ProjectType[]> {
	const { data, error } = await supabase.from(projectTypesTable).select('key, name, reference_project_id').order('name');
	if (error) throw error;
	const rows = data as ProjectTypeRow[];
	const namesById = await getProjectNamesByIds(supabase, rows.map((row) => row.reference_project_id));
	return rows.map((row) => parseProjectTypeRow(row, namesById));
}

async function getProjectNamesByIds(supabase: SupabaseClient, projectIds: (string | null)[]): Promise<Map<string, string>> {
	const chosenIds = projectIds.filter((projectId) => projectId !== null);
	if (chosenIds.length === 0) return new Map();
	const { data, error } = await supabase.from('projects').select('id, name').in('id', chosenIds);
	if (error) throw error;
	return new Map((data as { id: string; name: string }[]).map((project) => [project.id, project.name]));
}

function parseProjectTypeRow(row: ProjectTypeRow, namesById: Map<string, string>): ProjectType {
	const referenceProjectId = row.reference_project_id;
	return {
		key: row.key,
		name: row.name,
		referenceProjectId,
		referenceProjectName: namesById.get(referenceProjectId ?? '') ?? ''
	};
}
