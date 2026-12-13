import type { SupabaseClient } from '@supabase/supabase-js';
import type { ProjectType } from '$lib/data/projectTypes/projectType';

type ProjectTypeRow = {
	key: string;
	name: string;
	reference_project_id: string | null;
	reference: { name: string } | null;
};

export const projectTypesTable = 'project_types';

/** Every project type, by name, each with its reference project's name. */
export async function getAllProjectTypes(supabase: SupabaseClient): Promise<ProjectType[]> {
	const { data, error } = await supabase
		.from(projectTypesTable)
		.select('key, name, reference_project_id, reference:projects!project_types_reference_project_id_fkey(name)')
		.order('name');
	if (error) throw error;
	return (data as unknown as ProjectTypeRow[]).map(parseProjectTypeRow);
}

function parseProjectTypeRow(row: ProjectTypeRow): ProjectType {
	const { reference } = row;
	return {
		key: row.key,
		name: row.name,
		referenceProjectId: row.reference_project_id,
		referenceProjectName: reference?.name ?? ''
	};
}
