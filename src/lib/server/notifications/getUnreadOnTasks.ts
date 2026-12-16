import { idBatches } from '$lib/server/schema/idBatches';
import type { SupabaseClient } from '@supabase/supabase-js';

/** What a person has not looked at on one task: how many notices of it are unread, and when the oldest came. */
export type UnreadOnTask = { count: number; oldestAt: string };

type UnreadRow = { task_id: string; created_at: string };

/**
 * The notices on each of these tasks that a person, under any of their logins, has not read, oldest
 * first: what has happened on each since they last looked. A task with nothing unread is left out.
 */
export async function getUnreadOnTasks(
	supabase: SupabaseClient,
	recipientIds: string[],
	taskIds: string[]
): Promise<Map<string, UnreadOnTask>> {
	if (recipientIds.length === 0) return new Map();
	const batches = await Promise.all(idBatches(taskIds).map((batch) => readUnreadAmong(supabase, recipientIds, batch)));
	return batches.flat().reduce(countedOnItsTask, new Map<string, UnreadOnTask>());
}

async function readUnreadAmong(supabase: SupabaseClient, recipientIds: string[], taskIds: string[]): Promise<UnreadRow[]> {
	const { data, error } = await supabase
		.from('notifications')
		.select('task_id, created_at')
		.in('recipient_id', recipientIds)
		.in('task_id', taskIds)
		.eq('is_read', false)
		.order('created_at', { ascending: true });
	if (error !== null) throw error;
	return (data ?? []) as UnreadRow[];
}

function countedOnItsTask(unreadByTask: Map<string, UnreadOnTask>, row: UnreadRow): Map<string, UnreadOnTask> {
	const counted = unreadByTask.get(row.task_id);
	const oldestAt = counted?.oldestAt ?? row.created_at;
	return unreadByTask.set(row.task_id, { count: (counted?.count ?? 0) + 1, oldestAt });
}
