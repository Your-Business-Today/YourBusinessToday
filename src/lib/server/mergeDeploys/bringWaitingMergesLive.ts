import type { SupabaseClient } from '@supabase/supabase-js';
import { readProjectsById } from '$lib/server/agentSkills/readProjectsById';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { bringMergesLive } from './bringMergesLive';
import { recentMergesSince } from './readMergeDeploys';

/**
 * Looks again at every project with a merge still waiting to go live, so a merge whose default branch runs no checks,
 * and so hears nothing more from GitHub, goes live without waiting for another merge. Gives the tasks brought live.
 */
export async function bringWaitingMergesLive(supabase: SupabaseClient, now: Date = new Date()): Promise<string[]> {
	const projectIds = await findProjectsWithWaitingMerges(supabase, now);
	const projects = await readProjectsById(supabase, projectIds);
	const taskIds: string[] = [];
	for (const project of projects) taskIds.push(...(await bringMergesLive(supabase, project)));
	return taskIds;
}

async function findProjectsWithWaitingMerges(supabase: SupabaseClient, now: Date): Promise<string[]> {
	const { data, error } = await supabase
		.from('task_merge_deploys')
		.select('project_id')
		.is('live_at', null)
		.gte('merged_at', recentMergesSince(now));
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return [...new Set((data ?? []).map((row) => row.project_id as string))];
}
