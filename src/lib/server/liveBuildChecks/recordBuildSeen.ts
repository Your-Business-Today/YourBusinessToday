import type { SupabaseClient } from '@supabase/supabase-js';
import { hasFailedLine, type SeenLine } from '$lib/data/liveBuildChecks/buildSeenRules';
import { buildSeenMessage, fixDetailsFor, fixTitleFor } from '$lib/data/liveBuildChecks/buildSeenWording';
import { departments } from '$lib/data/department';
import { taskKinds } from '$lib/data/taskKind';
import { postMessage } from '$lib/server/conversations/postMessage';
import { createTask } from '$lib/server/projects/createTask';
import type { Project } from '$lib/server/projects/projectRecord';
import { liveBuildChecksTable, type BuildToSee } from './buildsToSee';

const uniqueViolation = '23505';

/** Whether this going live of the build has a check already: the first one stands, and sending it again changes nothing. */
async function keepCheck(service: SupabaseClient, build: BuildToSee, lines: SeenLine[], checkedAt: string): Promise<string | null> {
	const row = { task_id: build.taskId, live_at: build.wentLiveAt, lines, checked_at: checkedAt };
	const { data, error } = await service.from(liveBuildChecksTable).insert(row).select('id').single();
	if (error?.code === uniqueViolation) return null;
	if (error !== null) throw error;
	return data.id as string;
}

async function raiseFix(service: SupabaseClient, project: Project, build: BuildToSee, lines: SeenLine[], checkedAt: string): Promise<string> {
	const seed = {
		title: fixTitleFor(lines),
		details: fixDetailsFor({ id: build.taskId, title: build.title }, lines, checkedAt),
		dueDate: null,
		parentTaskId: null,
		waitsForTaskId: null,
		goalId: build.goalId,
		kind: taskKinds.work,
		department: departments.development
	};
	return createTask(service, project.id, seed, project.ownerId);
}

/**
 * Records what a check of the live site saw of one build: the lines stay on the record, the task carries them as a
 * message, and a line that failed raises one FIX on the project. Answers whether this was the first check of it.
 */
export async function recordBuildSeen(service: SupabaseClient, project: Project, build: BuildToSee, lines: SeenLine[], now: Date): Promise<boolean> {
	const checkedAt = now.toISOString();
	const checkId = await keepCheck(service, build, lines, checkedAt);
	if (checkId === null) return false;
	await postMessage(service, { taskId: build.taskId }, project.ownerId, buildSeenMessage(lines, checkedAt));
	if (!hasFailedLine(lines)) return true;
	const fixTaskId = await raiseFix(service, project, build, lines, checkedAt);
	const { error } = await service.from(liveBuildChecksTable).update({ fix_task_id: fixTaskId }).eq('id', checkId);
	if (error !== null) throw error;
	return true;
}
