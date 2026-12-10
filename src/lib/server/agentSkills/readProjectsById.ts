import { parseProjectRecord, type Project } from '$lib/server/projects/projectRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The projects with the given ids, those the reader may see, in no set order. */
export async function readProjectsById(supabase: SupabaseClient, projectIds: string[]): Promise<Project[]> {
	if (projectIds.length === 0) return [];
	const { data, error } = await supabase.from('projects').select('*').in('id', projectIds);
	if (error) throw error;
	return (data ?? []).map(parseProjectRecord);
}
