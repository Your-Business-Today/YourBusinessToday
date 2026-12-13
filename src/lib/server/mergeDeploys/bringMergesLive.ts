import type { SupabaseClient } from '@supabase/supabase-js';
import { finishMergedWork } from '$lib/server/lifecycle/finishMergedWork';
import type { Project } from '$lib/server/projects/projectRecord';
import { findPromotedTaskIds } from './findPromotedTaskIds';
import { liveMerges, type LiveMerge } from './liveMerges';
import { markTaskLive } from './markTaskLive';
import { recordTaskLive } from './recordTaskLive';
import { liveMessage, livePartMessage, promotedLiveMessage, promotionPublishedMessage } from './mergeDeployMessages';
import { readRecentMerges } from './readMergeDeploys';

/**
 * Brings live every merge on the project whose checks have now passed, or on which no check started: a promoted task
 * is marked live, all the tasks of one deploy at one moment and each at the first deploy that carried it, and a task
 * merged straight into the default branch is marked done and live, unless its lifecycle says parts are still left.
 */
export async function bringMergesLive(supabase: SupabaseClient, project: Project): Promise<string[]> {
	const { merges, checks } = await readRecentMerges(supabase, project.id);
	const nowLive = earliestFirst(liveMerges(merges, checks));
	const promotedTaskIds = await findPromotedTaskIds(supabase, nowLive.map((merge) => merge.taskId));
	for (const merge of nowLive) {
		await recordMergeLive(supabase, merge);
		const isPromoted = promotedTaskIds.has(merge.taskId);
		const tellTask = isPromoted ? bringPromotedTaskLive : finishMergedTask;
		await tellTask(supabase, project, merge);
	}
	return [...new Set(nowLive.map((merge) => merge.taskId))];
}

function earliestFirst(merges: LiveMerge[]): LiveMerge[] {
	return [...merges].sort((first, second) => first.liveAt.localeCompare(second.liveAt));
}

async function recordMergeLive(supabase: SupabaseClient, merge: LiveMerge): Promise<void> {
	const { error } = await supabase.from('task_merge_deploys').update({ live_at: merge.liveAt }).eq('id', merge.id);
	if (error) throw error;
}

async function bringPromotedTaskLive(supabase: SupabaseClient, project: Project, merge: LiveMerge) {
	const tellPromotion = merge.isUnwatched ? promotedLiveMessage : promotionPublishedMessage;
	await markTaskLive(supabase, merge.taskId, project, merge.liveAt, tellPromotion(project, merge.pullRequestUrl));
}

async function finishMergedTask(supabase: SupabaseClient, project: Project, merge: LiveMerge) {
	const sentences = { finished: liveMessage(project), shipped: livePartMessage(project) };
	const isDone = await finishMergedWork(supabase, { taskId: merge.taskId, authorAccountId: project.ownerId, ...sentences });
	if (!isDone) return;
	await recordTaskLive(supabase, merge.taskId, merge.liveAt);
}
