import type { SupabaseClient } from '@supabase/supabase-js';
import { doneTaskStatus, type TaskStatus } from '$lib/data/taskStatus';

const fullyComplete = 100;

/** Write a task's status and who set it, filling its completion when it is done. */
export async function writeTaskStatus(
	supabase: SupabaseClient,
	taskId: string,
	status: TaskStatus,
	movedBy: string | null
): Promise<void> {
	const completion = status === doneTaskStatus ? { completion_percent: fullyComplete } : {};
	const { error } = await supabase
		.from('tasks')
		.update({ status, status_set_by: movedBy, ...completion })
		.eq('id', taskId);
	if (error) throw error;
}
