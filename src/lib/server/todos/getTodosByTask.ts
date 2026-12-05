import type { SupabaseClient } from '@supabase/supabase-js';
import { idBatches } from '$lib/server/schema/idBatches';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { parseTodoRecord, type Todo } from './todoRecord';
import { withTodoColumns } from './withTodoColumns';

/** The to-dos under each of these tasks, oldest first, keyed by the task they serve. */
export async function getTodosByTask(supabase: SupabaseClient, taskIds: string[]): Promise<Record<string, Todo[]>> {
	const batches = await Promise.all(idBatches(taskIds).map((batch) => readTodosUnder(supabase, batch)));
	return todosKeyedByTask(batches.flat());
}

async function readTodosUnder(supabase: SupabaseClient, taskIds: string[]): Promise<Todo[]> {
	const { data, error } = await withTodoColumns((columns) =>
		supabase.from('todos').select(columns).in('task_id', taskIds).order('created_at', { ascending: true })
	);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return ((data ?? []) as Record<string, unknown>[]).map(parseTodoRecord);
}

function todosKeyedByTask(todos: Todo[]): Record<string, Todo[]> {
	const keyed: Record<string, Todo[]> = {};
	for (const todo of todos) {
		const taskId = todo.taskId ?? '';
		keyed[taskId] = [...(keyed[taskId] ?? []), todo];
	}
	return keyed;
}
