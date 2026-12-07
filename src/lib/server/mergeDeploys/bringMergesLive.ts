import type { SupabaseClient } from '@supabase/supabase-js';
import { finishMergedWork } from '$lib/server/lifecycle/finishMergedWork';
import type { Project } from '$lib/server/projects/projectRecord';
import { findPromotedTaskIds } from './findPromotedTaskIds';
import { liveMerges } from './liveMerges';
import { markTaskLive } from './markTaskLive';
import { liveMessage, livePartMessage, promotionPublishedMessage } from './mergeDeployMessages';
import type { MergeDeploy } from './mergeDeploy';
import { readRecentMerges } from './readMergeDeploys';

/**
 * Brings live every merge on the project whose checks have now passed: a promoted task is marked live, all the
 * tasks of one deploy at one moment, and a task merged straight into the default branch is marked done, unless its
 * lifecycle says parts are still left.
 */
export async function bringMergesLive(supabase: SupabaseClient, project: Project): Promise<string[]> {
	const { merges, checks } = await readRecentMerges(supabase, project.id);
	const nowLive = liveMerges(merges, checks);
	const promotedTaskIds = await findPromotedTaskIds(supabase, nowLive.map((merge) => merge.taskId));
	const liveAt = new Date().toISOString();
	for (const merge of nowLive) {
		await recordMergeLive(supabase, merge, liveAt);
		const isPromoted = promotedTaskIds.has(merge.taskId);
		const tellTask = isPromoted ? bringPromotedTaskLive : finishMergedTask;
		await tellTask(supabase, project, merge, liveAt);
	}
	return nowLive.map((merge) => merge.taskId);
}

async function recordMergeLive(supabase: SupabaseClient, merge: MergeDeploy, liveAt: string): Promise<void> {
	const { error } = await supabase.from('task_merge_deploys').update({ live_at: liveAt }).eq('id', merge.id);
	if (error) throw error;
}

async function bringPromotedTaskLive(supabase: SupabaseClient, project: Project, merge: MergeDeploy, liveAt: string) {
	await markTaskLive(supabase, merge.taskId, project, liveAt, promotionPublishedMessage(project, merge.pullRequestUrl));
}

async function finishMergedTask(supabase: SupabaseClient, project: Project, merge: MergeDeploy): Promise<void> {
	const sentences = { finished: liveMessage(project), shipped: livePartMessage(project) };
	await finishMergedWork(supabase, { taskId: merge.taskId, authorAccountId: project.ownerId, ...sentences });
}
