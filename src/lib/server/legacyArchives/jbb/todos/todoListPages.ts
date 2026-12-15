import { error } from '@sveltejs/kit';
import type { SupabaseClient } from '@supabase/supabase-js';
import { archiveHref } from '$lib/legacyArchives/jbb/jbbArchiveSite';
import { archivedProjectOf } from '$lib/legacyArchives/jbb/projects/archivedProject';
import { todoPaneAskedFor, todoPaneTabsOf, todosOnPane } from '$lib/legacyArchives/jbb/todos/todoPanes';
import { readProjectFieldsOf } from '../projects/archivedProjectsReader';
import { readTodosIn } from './archivedTodosReader';
import type { ArchivedTodo } from '$lib/legacyArchives/jbb/todos/archivedTodos';
import type { LegacyArchive } from '../../legacyArchiveRecord';

const notFound = 404;
const noSuchProject = 'The export kept no project at this address.';

/** Every to-do across the company, on the status tab the address asks for, each with its project. */
export async function loadCompanyTodos(supabase: SupabaseClient, archive: LegacyArchive, url: URL) {
	const todos = await readTodosIn(supabase, archive);
	return listOf(todos, archiveHref('/todos'), url);
}

/** One project's to-dos, on the status tab the address asks for. */
export async function loadProjectTodos(supabase: SupabaseClient, archive: LegacyArchive | null, projectId: string, url: URL) {
	if (archive === null) error(notFound, noSuchProject);
	const [projectFields, todos] = await Promise.all([readProjectFieldsOf(supabase, archive, projectId), readTodosIn(supabase, archive)]);
	if (projectFields === null) error(notFound, noSuchProject);
	const projectTodos = todos.filter((todo) => todo.projectId === projectId);
	return { project: archivedProjectOf(projectFields), ...listOf(projectTodos, archiveHref(`/projects/${projectId}/todos`), url) };
}

/** A to-do list as its page reads it. */
export type TodoList = ReturnType<typeof listOf>;

function listOf(todos: ArchivedTodo[], listHref: string, url: URL) {
	const pane = todoPaneAskedFor(url);
	return { pane, tabs: todoPaneTabsOf(listHref, todos), todos: todosOnPane(todos, pane) };
}
