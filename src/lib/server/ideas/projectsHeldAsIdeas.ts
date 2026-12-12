import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { ideasTable } from './keptIdeas';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The projects moved to Ideas and not promoted since; none until migration 0368 has run. */
export async function findProjectsHeldAsIdeas(supabase: SupabaseClient): Promise<Set<string>> {
	const { data, error } = await supabase.from(ideasTable).select('project_id').is('promoted_at', null).not('project_id', 'is', null);
	if (isSchemaNotYetMigrated(error)) return new Set();
	if (error) throw error;
	return new Set(data.map((row) => String(row.project_id)));
}

/** A list of projects without the ones moved to Ideas: each is kept whole, and comes back when its idea is promoted. */
export async function withoutProjectsHeldAsIdeas<Listed extends { id: string }>(supabase: SupabaseClient, projects: Listed[]): Promise<Listed[]> {
	if (projects.length === 0) return projects;
	const heldAsIdeas = await findProjectsHeldAsIdeas(supabase);
	return projects.filter((project) => !heldAsIdeas.has(project.id));
}
