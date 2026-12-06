import type { SupabaseClient } from '@supabase/supabase-js';
import { addConversationParticipant } from '$lib/server/conversations/addConversationParticipant';
import { postMessage } from '$lib/server/conversations/postMessage';
import { updateTaskStatus } from '$lib/server/projects/updateTaskStatus';
import { inProgressTaskStatus } from '$lib/data/taskStatus';

const nobodySignedIn = null;

export type WorkLeftNotice = { taskId: string; authorAccountId: string; sentence: string };

/**
 * A task with parts still left stays open, In progress at its place in the queue, and whoever raised it joins its
 * conversation so the sentence saying what shipped and what is left reaches them.
 */
export async function keepTaskOpenForWorkLeft(supabase: SupabaseClient, notice: WorkLeftNotice): Promise<void> {
	const subject = { taskId: notice.taskId };
	await updateTaskStatus(supabase, notice.taskId, inProgressTaskStatus, nobodySignedIn);
	const raiserId = await readRaiserId(supabase, notice.taskId);
	if (raiserId !== null) await addConversationParticipant(supabase, subject, raiserId);
	await postMessage(supabase, subject, notice.authorAccountId, notice.sentence);
}

async function readRaiserId(supabase: SupabaseClient, taskId: string): Promise<string | null> {
	const { data, error } = await supabase
		.from('tasks')
		.select('requested_by, created_by')
		.eq('id', taskId)
		.maybeSingle();
	if (error) throw error;
	const row = data as { requested_by: string | null; created_by: string | null } | null;
	return row?.requested_by ?? row?.created_by ?? null;
}
