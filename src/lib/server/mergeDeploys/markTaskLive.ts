import type { SupabaseClient } from '@supabase/supabase-js';
import { postMessage } from '$lib/server/conversations/postMessage';
import type { Project } from '$lib/server/projects/projectRecord';

/** Records that a promotion carried the task's staged work live, and tells the task so, once: a task already live is left as it is. */
export async function markTaskLive(
	supabase: SupabaseClient,
	taskId: string,
	project: Project,
	liveAt: string,
	sentence: string
): Promise<void> {
	const { data, error } = await supabase.from('tasks').update({ live_at: liveAt }).eq('id', taskId).is('live_at', null).select('id');
	if (error) throw error;
	const isNewlyLive = (data ?? []).length > 0;
	if (!isNewlyLive) return;
	await postMessage(supabase, { taskId }, project.ownerId, sentence);
}
