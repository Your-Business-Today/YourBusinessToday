import { departments } from '$lib/data/department';
import { doneTaskStatus } from '$lib/data/taskStatus';
import { idBatches } from '$lib/server/schema/idBatches';
import { readEveryRow } from '$lib/server/schema/readEveryRow';
import { readEveryTask } from '$lib/server/projects/readEveryTask';
import type { ProjectTask } from '$lib/server/projects/taskRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

const buildDepartments = [departments.development, departments.infrastructure];

/**
 * The unfinished development and infrastructure tasks on the projects named whose conversation has ever asked someone a
 * question. Whether a question still waits is the next-action rule's to say; this only narrows the tasks it reads.
 */
export async function getBuildWorkWithQuestions(supabase: SupabaseClient, projectIds: string[]): Promise<ProjectTask[]> {
	if (projectIds.length === 0) return [];
	const openBuildWork = await readEveryTask((firstRow, lastRow) =>
		supabase
			.from('tasks')
			.select('*')
			.in('project_id', projectIds)
			.in('department', buildDepartments)
			.neq('status', doneTaskStatus)
			.order('id', { ascending: true })
			.range(firstRow, lastRow)
	);
	const askedTaskIds = await getTaskIdsWithQuestions(supabase, openBuildWork.map((task) => task.id));
	return openBuildWork.filter((task) => askedTaskIds.has(task.id));
}

async function getTaskIdsWithQuestions(supabase: SupabaseClient, taskIds: string[]): Promise<Set<string>> {
	const batches = await Promise.all(idBatches(taskIds).map((batch) => readQuestionTaskIds(supabase, batch)));
	return new Set(batches.flat());
}

async function readQuestionTaskIds(supabase: SupabaseClient, taskIds: string[]): Promise<string[]> {
	const rows = await readEveryRow((firstRow, lastRow) =>
		supabase
			.from('conversation_messages')
			.select('id, task_id')
			.in('task_id', taskIds)
			.not('awaiting_account_id', 'is', null)
			.order('id', { ascending: true })
			.range(firstRow, lastRow)
	);
	return rows.map((row) => row.task_id as string);
}
