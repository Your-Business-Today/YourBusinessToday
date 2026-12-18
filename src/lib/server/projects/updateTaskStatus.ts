import type { SupabaseClient } from '@supabase/supabase-js';
import type { TaskStatus } from '$lib/data/taskStatus';
import { bringStoriesInStep } from './bringStoriesInStep';
import { writeTaskStatus } from './writeTaskStatus';

/**
 * Move a task to a status, recording who moved it so the feed can say so, and bring the story it is part of in step.
 * A merged pull request moves it with nobody signed in: pass null.
 */
export async function updateTaskStatus(
	supabase: SupabaseClient,
	taskId: string,
	status: TaskStatus,
	movedBy: string | null
): Promise<void> {
	await writeTaskStatus(supabase, taskId, status, movedBy);
	await bringStoriesInStep(supabase, taskId, movedBy);
}
