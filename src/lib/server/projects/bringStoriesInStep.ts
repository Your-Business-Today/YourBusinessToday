import type { SupabaseClient } from '@supabase/supabase-js';
import { getSubtasks } from './getSubtasks';
import { writeTaskStatus } from './writeTaskStatus';
import { readWorkLeft } from '$lib/server/lifecycle/readWorkLeft';
import { parseTaskStatus, type TaskStatus } from '$lib/data/taskStatus';
import { storyStatusFromParts, type StoryAndParts } from '$lib/data/storyStatus';

type TaskPlace = { status: TaskStatus; storyId: string | null };

/**
 * Once a part has moved, the story it belongs to is moved to where its parts now stand, and so on up the tree,
 * so no story sits in the backlog looking unbuilt while its parts are built.
 */
export async function bringStoriesInStep(supabase: SupabaseClient, partId: string, movedBy: string | null): Promise<void> {
	const part = await readTaskPlace(supabase, partId);
	let storyId = part?.storyId ?? null;
	while (storyId !== null) {
		const story = await readTaskPlace(supabase, storyId);
		if (story === null) return;
		const hasMoved = await bringStoryInStep(supabase, storyId, story.status, movedBy);
		if (!hasMoved) return;
		storyId = story.storyId;
	}
}

async function bringStoryInStep(
	supabase: SupabaseClient,
	storyId: string,
	storyStatus: TaskStatus,
	movedBy: string | null
): Promise<boolean> {
	const story = await readStoryAndParts(supabase, storyId, storyStatus);
	const status = storyStatusFromParts(story);
	if (status === null) return false;
	await writeTaskStatus(supabase, storyId, status, movedBy);
	return true;
}

async function readStoryAndParts(supabase: SupabaseClient, storyId: string, storyStatus: TaskStatus): Promise<StoryAndParts> {
	const [parts, workLeft] = await Promise.all([getSubtasks(supabase, storyId), readWorkLeft(supabase, storyId)]);
	const partStatuses = parts.map((part) => part.status);
	return { storyStatus, partStatuses, hasWorkLeft: workLeft !== null };
}

async function readTaskPlace(supabase: SupabaseClient, taskId: string): Promise<TaskPlace | null> {
	const { data, error } = await supabase.from('tasks').select('status, parent_task_id').eq('id', taskId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	const row = data as { status: string; parent_task_id: string | null };
	return { status: parseTaskStatus(row.status), storyId: row.parent_task_id };
}
