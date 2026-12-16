import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { linkedTodosOf, todoActivityOf, todoTasksOf } from '$lib/legacyArchives/jbb/todos/todoDetail';
import { readFieldsOf } from '../progress/progressTables';
import { readStaffNamesIn } from '../activity/staffNamesReader';
import { readTodosIn } from './archivedTodosReader';
import { TodoTables } from './todoTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchTodo = 'The export kept no to-do at this address.';

/** One to-do with its checklist, its timeline and the to-dos linked to it. */
export async function loadTodo(supabase: SupabaseClient, archive: LegacyArchive | null, todoId: string) {
	if (archive === null) error(notFound, noSuchTodo);
	const read = (tableName: string) => readFieldsOf(supabase, archive.id, tableName);
	const [todos, taskRows, activityRows, linkRows, staffNames] = await Promise.all([
		readTodosIn(supabase, archive),
		read(TodoTables.tasks),
		read(TodoTables.activities),
		read(TodoTables.links),
		readStaffNamesIn(supabase, archive)
	]);
	const todo = todos.find((kept) => kept.todoId === todoId);
	if (todo === undefined) error(notFound, noSuchTodo);
	const isThisTodos = (fields: Record<string, string>) => fields.TodoItemId === todoId;
	return {
		todo,
		tasks: todoTasksOf(taskRows.filter(isThisTodos), staffNames),
		activity: todoActivityOf(activityRows.filter(isThisTodos), staffNames),
		linked: linkedTodosOf(linkRows, todoId, todos)
	};
}

/** A to-do's page as it reads it. */
export type TodoPage = Awaited<ReturnType<typeof loadTodo>>;
