import type { SupabaseClient } from '@supabase/supabase-js';

/** The name of each organisation the projects are for, by its id. */
export async function organisationNamesById(supabase: SupabaseClient, projects: { organisationId: string | null }[]): Promise<Map<string, string>> {
	const organisationIds = [...new Set(projects.flatMap((project) => (project.organisationId === null ? [] : [project.organisationId])))];
	if (organisationIds.length === 0) return new Map();
	const { data, error } = await supabase.from('organisations').select('id, name').in('id', organisationIds);
	if (error) throw error;
	return new Map(data.map((row) => [String(row.id), String(row.name)]));
}
