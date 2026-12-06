import type { SupabaseClient } from '@supabase/supabase-js';
import { keepTaskOpenForWorkLeft } from './keepTaskOpenForWorkLeft';
import { postMessage } from '$lib/server/conversations/postMessage';
import { readWorkLeft } from './readWorkLeft';
import { updateTaskStatus } from '$lib/server/projects/updateTaskStatus';
import { doneTaskStatus } from '$lib/data/taskStatus';
import { workLeftSentence } from '$lib/data/workLeft';

const nobodySignedIn = null;

export type MergeSentences = { finished: string; shipped: string };

export type MergedWork = MergeSentences & { taskId: string; authorAccountId: string };

/**
 * Merged work closes its task with the finished sentence, unless the task's lifecycle says parts are still left:
 * then the task stays open and is told what shipped and what is left.
 */
export async function finishMergedWork(supabase: SupabaseClient, work: MergedWork): Promise<void> {
	const workLeft = await readWorkLeft(supabase, work.taskId);
	if (workLeft === null) {
		await updateTaskStatus(supabase, work.taskId, doneTaskStatus, nobodySignedIn);
		await postMessage(supabase, { taskId: work.taskId }, work.authorAccountId, work.finished);
		return;
	}
	const sentence = `${work.shipped} ${workLeftSentence(workLeft)}`;
	await keepTaskOpenForWorkLeft(supabase, { taskId: work.taskId, authorAccountId: work.authorAccountId, sentence });
}
