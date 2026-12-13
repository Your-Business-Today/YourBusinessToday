import type { SupabaseClient } from '@supabase/supabase-js';
import { awaitMergeDeploy } from '$lib/server/mergeDeploys/awaitMergeDeploy';
import {
	awaitingDeployMessage,
	mergedPartMessage,
	stagedPartMessage,
	stagingMergeMessage
} from '$lib/server/mergeDeploys/mergeDeployMessages';
import { bringMergesLive } from '$lib/server/mergeDeploys/bringMergesLive';
import { recordTaskLive } from '$lib/server/mergeDeploys/recordTaskLive';
import { postMessage } from '$lib/server/conversations/postMessage';
import { finishMergedWork, type MergeSentences } from '$lib/server/lifecycle/finishMergedWork';
import { recordTaskStaged } from '$lib/server/projects/recordTaskStaged';
import type { Project } from '$lib/server/projects/projectRecord';
import type { ProjectTask } from '$lib/server/projects/taskRecord';
import type { PullRequestEvent } from './readPullRequestEvent';
import { supportTaskKind } from '$lib/data/taskKind';
import { isStagingBranch } from '$lib/data/stagingBranch';

/**
 * A merged pull request on a task's branch: into staging it marks the task done and staged at once, since the
 * promotion is the deploy that takes it live; into the default branch it marks the task done once the merge's
 * checks there pass, or at once where none report. A task whose lifecycle says parts are still left stays open
 * instead. A support task is told, and left for its answer.
 */
export async function recordMergedPullRequest(
	supabase: SupabaseClient,
	task: ProjectTask,
	project: Project,
	pullRequest: PullRequestEvent
): Promise<void> {
	const merged = `Merged: ${pullRequest.url} brought ${task.branchName} into ${mergedInto(pullRequest, project)}`;
	const isStaged = isStagingBranch(pullRequest.baseBranch, project.defaultBranch);
	if (isStaged) {
		await recordTaskStaged(supabase, task.id, new Date());
	}
	if (task.kind === supportTaskKind) {
		const sentence = `${merged}. Resolve this with the answer the person who raised it will read.`;
		await postMessage(supabase, { taskId: task.id }, project.ownerId, sentence);
		return;
	}
	if (isStaged) {
		const sentences = { finished: stagingMergeMessage(merged, project), shipped: stagedPartMessage(merged, project) };
		await finishOnTask(supabase, task, project, sentences);
		return;
	}
	const isAwaitingDeploy = await awaitMergeDeploy(supabase, task.id, project, pullRequest);
	if (isAwaitingDeploy) {
		await postMessage(supabase, { taskId: task.id }, project.ownerId, awaitingDeployMessage(merged, project));
		await bringMergesLive(supabase, project);
		return;
	}
	await finishUnwatchedMerge(supabase, task, project, merged);
}

async function finishUnwatchedMerge(supabase: SupabaseClient, task: ProjectTask, project: Project, merged: string) {
	const sentences = { finished: `${merged}, so this task is done.`, shipped: mergedPartMessage(merged) };
	const isDone = await finishOnTask(supabase, task, project, sentences);
	if (!isDone) return;
	await recordTaskLive(supabase, task.id, new Date().toISOString());
}

async function finishOnTask(supabase: SupabaseClient, task: ProjectTask, project: Project, sentences: MergeSentences) {
	return finishMergedWork(supabase, { taskId: task.id, authorAccountId: project.ownerId, ...sentences });
}

/** The branch a merge landed on: the one GitHub named, or the default branch when it named none. */
function mergedInto(pullRequest: PullRequestEvent, project: Project): string {
	return pullRequest.baseBranch === '' ? project.defaultBranch : pullRequest.baseBranch;
}
