import type { SupabaseClient } from '@supabase/supabase-js';
import { isGoalSubject, type ConversationSubject } from '$lib/server/conversations/conversationSubject';
import { isReleasingWork, workLeftSentence } from '$lib/data/workLeft';
import { isTaskDone, parseTaskStatus } from '$lib/data/taskStatus';
import { keepTaskOpenForWorkLeft } from './keepTaskOpenForWorkLeft';
import type { LifecycleStepInput } from '$lib/data/validateLifecycleStep';

const nothingToAdd = '';

const reopenedSentence =
	'This task was marked done when its work merged, but it was released with parts still left, so it is back ' +
	'In progress in its place in the queue.';

/**
 * Work released on a task already marked done says the merge closed it too soon: the task is put back In progress
 * and told what is left. Returns a sentence for the caller, empty when nothing was reopened.
 */
export async function reopenReleasedTask(
	supabase: SupabaseClient,
	subject: ConversationSubject,
	step: LifecycleStepInput,
	authorAccountId: string
): Promise<string> {
	if (isGoalSubject(subject) || !isReleasingWork(step.step)) return nothingToAdd;
	const isDone = await isTaskMarkedDone(supabase, subject.taskId);
	if (!isDone) return nothingToAdd;
	const sentence = `${reopenedSentence} ${workLeftSentence({ note: step.note })}`;
	await keepTaskOpenForWorkLeft(supabase, { taskId: subject.taskId, authorAccountId, sentence });
	return ' It had been marked done, so it is back In progress, with what is left said on its conversation.';
}

async function isTaskMarkedDone(supabase: SupabaseClient, taskId: string): Promise<boolean> {
	const { data, error } = await supabase.from('tasks').select('status').eq('id', taskId).maybeSingle();
	if (error) throw error;
	const row = data as { status: string } | null;
	return row !== null && isTaskDone(parseTaskStatus(row.status));
}
