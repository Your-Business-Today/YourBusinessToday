import type { SupabaseClient } from '@supabase/supabase-js';

/** Move an attachment from one task to another. Its file stays where it lies: only the task it is on changes. */
export async function moveTaskAttachment(
	supabase: SupabaseClient,
	attachmentId: string,
	fromTaskId: string,
	toTaskId: string
): Promise<void> {
	const { error } = await supabase
		.from('task_attachments')
		.update({ task_id: toTaskId })
		.eq('id', attachmentId)
		.eq('task_id', fromTaskId);
	if (error) throw error;
}
