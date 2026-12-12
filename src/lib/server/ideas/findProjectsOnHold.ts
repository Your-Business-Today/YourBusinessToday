import { onHoldProjectStatus } from '$lib/data/projectStatus';
import { withoutProjectsHeldAsIdeas } from './projectsHeldAsIdeas';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A project on hold that could move to Ideas. */
export type ProjectOnHold = { id: string; name: string };

/** The projects on hold the reader can reach and has not moved to Ideas yet, by name. */
export async function findProjectsOnHold(supabase: SupabaseClient): Promise<ProjectOnHold[]> {
	const { data, error } = await supabase.from('projects').select('id, name').eq('status', onHoldProjectStatus).order('name');
	if (error) throw error;
	const projectsOnHold = data.map((row) => ({ id: String(row.id), name: String(row.name) }));
	return withoutProjectsHeldAsIdeas(supabase, projectsOnHold);
}
