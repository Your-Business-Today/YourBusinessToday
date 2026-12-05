import type { SupabaseClient } from '@supabase/supabase-js';
import { todoStatuses } from '$lib/data/todo';
import { parseTodoRecord, type Todo } from './todoRecord';
import { withTodoColumns } from './withTodoColumns';
import type { TodoChanges } from '$lib/data/validateTodo';

/** Where a new to-do sits: whose it is, the task and project it was born out of, and the company of one on no project. */
export type TodoPlace = {
	ownerAccountId: string | null;
	projectId: string | null;
	taskId: string | null;
	organisationId?: string | null;
};

/** Who a to-do is now, and the company it carries, when either changes. */
type TodoHolding = { ownerAccountId?: string | null; organisationId?: string | null };

export async function addTodo(
	supabase: SupabaseClient,
	place: TodoPlace,
	changes: TodoChanges & { title: string },
	createdBy: string
): Promise<Todo> {
	const row = {
		owner_account_id: place.ownerAccountId,
		project_id: place.projectId,
		task_id: place.taskId,
		...placedCompanyColumn(place),
		...changeColumns(changes),
		created_by: createdBy
	};
	const { data, error } = await withTodoColumns((columns) => supabase.from('todos').insert(row).select(columns).single());
	if (error) throw error;
	return parseTodoRecord(data as Record<string, unknown>);
}

export async function updateTodo(
	supabase: SupabaseClient,
	todoId: string,
	changes: TodoChanges & TodoHolding
): Promise<Todo> {
	const owner = 'ownerAccountId' in changes ? { owner_account_id: changes.ownerAccountId } : {};
	const columns = { ...changeColumns(changes), ...owner, ...companyColumn(changes), updated_at: new Date().toISOString() };
	const { data, error } = await withTodoColumns((selected) =>
		supabase.from('todos').update(columns).eq('id', todoId).select(selected).single()
	);
	if (error) throw error;
	return parseTodoRecord(data as Record<string, unknown>);
}

/** Deletes a to-do, answering whether it went: only its owner or whoever raised it may delete it. */
export async function deleteTodo(supabase: SupabaseClient, todoId: string): Promise<boolean> {
	const { data, error } = await supabase.from('todos').delete().eq('id', todoId).select('id');
	if (error) throw error;
	return (data ?? []).length > 0;
}

function placedCompanyColumn(place: TodoPlace): Record<string, unknown> {
	const organisationId = place.organisationId ?? null;
	if (organisationId === null) return {};
	return { organisation_id: organisationId };
}

/** The company column, written only when a company is given or cleared, so a to-do without one is saved before migration 0329 runs. */
function companyColumn(holding: TodoHolding): Record<string, unknown> {
	if (holding.organisationId === undefined) return {};
	return { organisation_id: holding.organisationId };
}

function changeColumns(changes: TodoChanges): Record<string, unknown> {
	const columns: Record<string, unknown> = {};
	if (changes.title !== undefined) columns.title = changes.title;
	if (changes.notes !== undefined) columns.notes = changes.notes;
	if (changes.dueDate !== undefined) columns.due_date = changes.dueDate;
	if (changes.status !== undefined) {
		columns.status = changes.status;
		const isDone = changes.status === todoStatuses.done;
		columns.completed_at = isDone ? new Date().toISOString() : null;
	}
	return columns;
}
