import type { SupabaseClient } from '@supabase/supabase-js';
import { archivedTodoOf, todosNewestFirst, type ArchivedTodo } from '$lib/legacyArchives/jbb/todos/archivedTodos';
import { readFieldsOf } from '../progress/progressTables';
import { ProjectTables } from '../projects/archivedProjectsReader';
import { readStaffNamesIn } from '../activity/staffNamesReader';
import { TodoTables } from './todoTables';
import type { LegacyArchive } from '../../legacyArchiveRecord';

/** Every to-do the export kept, company-wide and on every project, newest raised first. */
export async function readTodosIn(supabase: SupabaseClient, archive: LegacyArchive): Promise<ArchivedTodo[]> {
	const [todoRows, projectRows, staffNames] = await Promise.all([
		readFieldsOf(supabase, archive.id, TodoTables.items),
		readFieldsOf(supabase, archive.id, ProjectTables.projects),
		readStaffNamesIn(supabase, archive)
	]);
	const projectNames = new Map(projectRows.map(({ ProjectId = '', Name = '' }) => [ProjectId, Name]));
	const reading = { staffNames, projectNames, exportBuiltAt: archive.exportBuiltAt };
	return todosNewestFirst(todoRows.map((fields) => archivedTodoOf(fields, reading)));
}
